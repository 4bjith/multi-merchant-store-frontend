export interface Store {
    _id: string;
    name: string;
    slug: string;
    logo?: string;
    templateId?: string | {
        _id: string;
        name: string;
        slug: string;
    };
    userId?: any;
}