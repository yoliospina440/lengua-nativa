import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, SaberItem } from '../types';
import { Send, Sparkles, Flame, EyeOff, AlertCircle, RefreshCw } from 'lucide-react';

interface FogonChatProps {
  onCompleteSaber: (id: string, answer: string) => void;
  completedIds: string[];
}

export default function FogonChat({ onCompleteSaber, completedIds }: FogonChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: '¡Chari renaciente! Bienvenido al calor del fogón. Aquí el territorio habla a través de nosotros. Soy Inamku-Bot, dinamizador de la palabra dormida del pueblo Pasto (Qwastu).\n\nConversemos sobre toponimias (los nombres de la madre tierra), antroponimias (el rastro de tus apellidos), mitos de origen, o la resistencia ancestral liderada por el Cacique Karatar.',
      timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
      saberesTitle: 'Diálogo Inicial',
      saberesContent: 'La palabra de los Pastos no está extinta, sino latente. Con cada conversación que entablamos, reavivamos el fogón.',
      caminandoText: 'Para iniciar nuestro camino, dime: ¿Cuál es tu apellido y en qué resguardo vives (Cumbal, Colimba o algún otro)? Tejeremos tu historia juntos.',
      hasInput: true,
      requirementAnswered: false,
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  
  // Ref for auto scroll
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isLoading) return;

    const userMsgText = inputVal.trim();
    setInputVal('');
    setApiError(null);

    // Create a copy of messages to add the user's message
    const updatedMessages = [...messages];

    // Find the last bot message that has an outstanding input requirement
    const activeBotMsgIndex = updatedMessages.reduceRight((acc, m, idx) => {
      if (acc === -1 && m.sender === 'bot' && m.hasInput && !m.requirementAnswered) {
        return idx;
      }
      return acc;
    }, -1);

    if (activeBotMsgIndex !== -1) {
      updatedMessages[activeBotMsgIndex].requirementAnswered = true;
      updatedMessages[activeBotMsgIndex].userResponse = userMsgText;
      
      // If they input back, we can register progress if appropriate
      // Let's check if the topic has completed
      const promptTitle = updatedMessages[activeBotMsgIndex].saberesTitle || 'Inamku-Bot Challenge';
      onCompleteSaber(`bot-${promptTitle.replace(/\s+/g, '-').toLowerCase()}`, userMsgText);
    }

    const newUserMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
    };

    const finalMessages = [...updatedMessages, newUserMsg];
    setMessages(finalMessages);
    setIsLoading(true);

    try {
      // Fetch response from server-end proxy
      const response = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: finalMessages }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Fallo al comunicarse con el servidor fogón.');
      }

      const responseData = await response.json();
      
      // Process result to extract sections
      const resultText: string = responseData.text;
      
      // Parse markdown sections
      let saberesTitle = 'Saberes del Territorio';
      let saberesContent = '';
      let caminandoText = '';
      let cleanText = resultText;

      const saberesRegex = /###\s*[\s\S]*?\*\*Saberes del Territorio\*\*([\s\S]*?)(?=---\s*###|###\s*[\s\S]*?\*\*Caminando la Palabra|$)/i;
      const caminandoRegex = /###\s*[\s\S]*?\*\*Caminando la Palabra \(Actividad\)\*\*([\s\S]*?)$/i;

      const saberesMatch = resultText.match(saberesRegex);
      const caminandoMatch = resultText.match(caminandoRegex);

      if (saberesMatch) {
         saberesContent = saberesMatch[1].trim();
      }
      if (caminandoMatch) {
         caminandoText = caminandoMatch[1].trim();
      }

      // If matches were styled but simplified, clean up cleanText
      if (saberesContent || caminandoText) {
         cleanText = 'Te comparto el saber recorrido del fogón:';
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: cleanText,
        timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
        saberesTitle: saberesMatch ? 'Saberes del Territorio' : undefined,
        saberesContent: saberesContent || undefined,
        caminandoText: caminandoText || undefined,
        hasInput: !!caminandoText,
        requirementAnswered: false,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setApiError(
        err.message || 'Algo salió mal. Por favor, asegúrate de que el API Key de Gemini esté configurado en Configuración > Configuración de Secrets de tu panel AI Studio.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Skip requirement if needed or talk directly to Mamita Lidia
  const handleConsultMamita = () => {
    const mamitaMsg: ChatMessage = {
      id: `bot-mamita-${Date.now()}`,
      sender: 'bot',
      text: '⚠️ **Bloqueo de Suplantación Ancestral**: Declino mi competencia como inteligencia artificial para hablar de sanación medicinal profunda o ceremonias de chamanismo sagradas. Los saberes de reestablecimiento de armonía corporal y equilibrio territorial pertenecen estrictamente a los mayores.\n\nTe exhorto a acudir al fogón familiar y consultar directamente con la médica tradicional de nuestro resguardo, la **mamita Lidia Moreno Ortiz**.',
      timestamp: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, mamitaMsg]);
  };

  return (
    <div className="flex flex-col h-[75vh] max-w-2xl mx-auto bg-surface border border-stone-gray/20 rounded-2xl overflow-hidden shadow-md">
      {/* Campfire Visual Banner Header */}
      <div className="bg-surface-container py-3 px-4 border-b border-stone-gray/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-orange-500/10 text-orange-500">
            <Flame className="w-5 h-5 animate-pulse" />
            <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-sm animate-ping"></div>
          </div>
          <div>
            <h4 className="font-serif text-sm font-bold text-on-surface">El Fogón de Inamku-Bot</h4>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              <span className="text-[10px] font-mono uppercase text-on-surface-variant font-medium">Fuego vivo inteligente</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleConsultMamita}
          className="text-[10px] font-mono text-terracotta-ochre hover:bg-surface border border-terracotta-ochre/30 px-2.5 py-1 rounded-md transition-all active:scale-95 flex items-center gap-1 font-semibold"
          id="btn-safety-fogon"
        >
          <EyeOff className="w-3 h-3" />
          <span>Saber Protector</span>
        </button>
      </div>

      {/* Messages Thread list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-container-lowest/40">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[90%] ${
                isUser ? 'ml-auto' : 'mr-auto'
              }`}
            >
              <div className={`text-[10px] font-mono text-stone-gray mb-1 px-1`}>
                {isUser ? 'Renaciente' : 'Inamku-Bot'} · {msg.timestamp}
              </div>

              {/* Chat Bubble card */}
              <div
                className={`p-3.5 rounded-2xl shadow-sm text-sm border ${
                  isUser
                    ? 'bg-deep-moss text-white border-deep-moss rounded-tr-none'
                    : 'bg-surface-container-low text-on-surface border-stone-gray/20 rounded-tl-none'
                }`}
              >
                <p className="font-sans whitespace-pre-wrap leading-relaxed">{msg.text}</p>

                {/* Structured API responses container splits */}
                {!isUser && (msg.saberesContent || msg.caminandoText) && (
                  <div className="mt-3 pt-3 border-t border-stone-gray/20 flex flex-col gap-3">
                    {msg.saberesContent && (
                      <div className="bg-surface p-3 rounded-lg border-l-4 border-deep-moss">
                        <span className="text-[10px] font-mono uppercase text-deep-moss font-bold block mb-1">
                          📚 Saberes del Territorio:
                        </span>
                        <p className="text-xs text-on-surface font-sans leading-relaxed">
                          {msg.saberesContent}
                        </p>
                      </div>
                    )}

                    {msg.caminandoText && (
                      <div className="bg-surface-container-high/80 p-3 rounded-lg border-l-4 border-terracotta-ochre">
                        <span className="text-[10px] font-mono uppercase text-terracotta-ochre font-bold block mb-1">
                          🌾 Caminando la Palabra:
                        </span>
                        <p className="text-xs text-on-surface font-sans leading-relaxed italic">
                          {msg.caminandoText}
                        </p>
                        
                        {msg.hasInput && !msg.requirementAnswered ? (
                          <div className="mt-2 text-[10px] font-mono text-orange-600/80 font-bold bg-orange-100/35 p-1 rounded">
                            * Responde en el cuadro inferior para poder continuar con el andamiaje del saber.
                          </div>
                        ) : (msg.requirementAnswered && msg.userResponse) ? (
                          <div className="mt-2 text-[10.5px] font-mono text-deep-moss font-bold bg-green-500/10 p-1 px-2 rounded flex items-center gap-1">
                            ✓ Palabra tejida: <span className="text-on-surface-variant font-normal italic">"{msg.userResponse}"</span>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-stone-gray/80 text-xs font-mono ml-1 py-1">
            <RefreshCw className="w-4 h-4 animate-spin text-deep-moss" />
            <span>Inamku atiza las brasas de la sabiduría...</span>
          </div>
        )}

        {apiError && (
          <div className="p-3 bg-error-container text-on-error-container rounded-xl border border-error/20 flex gap-2 text-xs">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-error" />
            <div className="flex-1">
              <span className="font-bold uppercase tracking-wide">Mensaje del Territorio: </span>
              <span>{apiError}</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar controls */}
      <form onSubmit={handleSend} className="p-3 bg-surface-container border-t border-stone-gray/20 flex gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={
            messages[messages.length - 1]?.sender === 'bot' &&
            messages[messages.length - 1]?.hasInput &&
            !messages[messages.length - 1]?.requirementAnswered
              ? 'Responde a la actividad aquí...'
              : 'Pregunta sobre un morfema (pi, quer) o cuenta una historia...'
          }
          className="flex-1 px-3.5 py-2.5 bg-surface text-on-surface rounded-xl border border-stone-gray/30 focus:outline-none focus:ring-1 focus:ring-deep-moss text-xs font-sans"
          id="chat-user-input"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-deep-moss text-white p-2.5 rounded-xl hover:bg-opacity-90 active:scale-95 transition-all shadow-sm flex items-center justify-center"
          id="btn-chat-send"
          disabled={isLoading || !inputVal.trim()}
          title="Tejer mi palabra"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
