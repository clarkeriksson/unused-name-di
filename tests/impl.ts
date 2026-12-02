declare const ENTITY1: unique symbol;
declare const ENTITY2: unique symbol;
declare const ENTITY3: unique symbol;

export interface Entity1 {
	id: string;
	tag: typeof ENTITY1;
}

export interface Entity2 {
	id: string;
	tag: typeof ENTITY2;
}

export interface Entity3 {
	id: string;
	tag: typeof ENTITY3;
}

export interface DbContext {
	entity1: Entity1[];
	entity2: Entity2[];
	entity3: Entity3[];
}

declare const REPOSITORY1: unique symbol;
declare const REPOSITORY2: unique symbol;
declare const REPOSITORY3: unique symbol;

export interface Repository1 {
	tag: typeof REPOSITORY1;
	getId(id: string): Entity1;
}

export interface Repository2 {
	tag: typeof REPOSITORY2;
	getId(id: string): Entity2;
}

export interface Repository3 {
	tag: typeof REPOSITORY3;
	getId(id: string): Entity3;
}
