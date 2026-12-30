export interface Hero {
    id: number;
    username: string;
    email: string;
    characterClassCode?: string;
    currentLevel: number;
    guildId?: number;
    guildName: string;
    department?:
        {
            id: number;
            name: string;
        };
}