import { Schema, Document } from 'mongoose';
export type RecordDocument = Record & Document;
export declare class Record {
    rank: string;
    mark: string;
    wind: string;
    athlete: string;
    dob: string;
    country: string;
    date: string;
    venue: string;
}
export declare const RecordSchema: Schema<Record, import("mongoose").Model<Record, any, any, any, (Document<unknown, any, Record, any, import("mongoose").DefaultSchemaOptions> & Record & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Record, any, import("mongoose").DefaultSchemaOptions> & Record & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}), any, Record>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Record, Document<unknown, {}, Record, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    rank?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    mark?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    wind?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    athlete?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    dob?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    country?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    date?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    venue?: import("mongoose").SchemaDefinitionProperty<string, Record, Document<unknown, {}, Record, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Record & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Record>;
