import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { DEFAULT_CHAT_MODEL_ID, type SupportedChatModelId } from "@nightcode/shared";
import { Mode } from "@nightcode/database/enums"; 

type PromptConfigContextValue = {
    mode: Mode,
    toggleMode: () => void;
    setMode: (mode: Mode) => void;
    model: SupportedChatModelId;
    setModel: (model: SupportedChatModelId) => void;
};

const PropmtConfigContext = createContext<PromptConfigContextValue | null>(null);

export function usePromptConfig(): PromptConfigContextValue {
    const value = useContext(PropmtConfigContext);
    if(!value) {
        throw new Error("usePropmtConfig must be used within a PromptConfigProvider");
    }
    return value;
};

type PropmptConfigProviderProps = {
    children: ReactNode;
};

export function PromptConfigProvider({ children }: PropmptConfigProviderProps) {
    const [mode, setMode] = useState<Mode>(Mode.BUILD);
    const [model, setModel] = useState<SupportedChatModelId>(DEFAULT_CHAT_MODEL_ID);

    const toggleMode = useCallback(() => {
        setMode((m) => (m === Mode.BUILD ? Mode.PLAN : Mode.BUILD));
    }, []);

    return (
        <PropmtConfigContext.Provider 
            value={{ 
                mode, 
                toggleMode, 
                setMode, 
                model, 
                setModel 
        }}>
            {children}
        </PropmtConfigContext.Provider>
    );
};