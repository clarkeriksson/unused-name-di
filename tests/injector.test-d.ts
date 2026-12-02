import { describe, expectTypeOf } from "vitest";

import { injector } from "../src";
import { TaggedConstructor, TaggedFactory } from "../src/provider";

const DEP0: unique symbol = Symbol();
const DEP1: unique symbol = Symbol();
const DEP2: unique symbol = Symbol();

interface Dep0 {
	readonly dep0: typeof DEP0;
}

interface Dep1 {
	readonly dep1: typeof DEP1;
}

interface Dep2 {
	readonly dep2: typeof DEP2;
}

type Invariants = {
	Dep0: Dep0;
	Dep1: Dep1;
	Dep2: Dep2;
	Service: Service;
};

type InvariantsWithoutDep0 = Omit<Invariants, "Dep0">;

declare const SERVICE: unique symbol;
interface Service {
	service: typeof SERVICE;
}

class ServiceClass implements Service {
	service: typeof SERVICE = SERVICE;
	constructor(dep0: Dep0, dep2: Dep2, dep1: Dep1) {
		if (dep0.dep0 !== DEP0 || dep2.dep2 !== DEP2 || dep1.dep1 !== DEP1)
			throw Error();
	}
}

function ServiceFactory(dep0: Dep0, dep2: Dep2, dep1: Dep1): Service {
	if (dep0.dep0 !== DEP0 || dep2.dep2 !== DEP2 || dep1.dep1 !== DEP1)
		throw Error();
	return {
		service: SERVICE,
	};
}

async function ServicePromiseFactory(
	dep0: Dep0,
	dep2: Dep2,
	dep1: Dep1,
): Promise<Service> {
	if (dep0.dep0 !== DEP0 || dep2.dep2 !== DEP2 || dep1.dep1 !== DEP1)
		throw Error();
	return Promise.resolve({ service: SERVICE });
}

const inject = injector<Invariants>();

const injectedCtor = inject.ctor(ServiceClass, ["Dep0", "Dep2", "Dep1"]);
expectTypeOf(injectedCtor).toEqualTypeOf<
	TaggedConstructor<Invariants, typeof ServiceClass, ["Dep0", "Dep2", "Dep1"]>
>();
expectTypeOf(injectedCtor).not.toEqualTypeOf<
	//prettier-ignore
	//@ts-expect-error
	TaggedConstructor<Invariants, typeof ServiceClass, ["Dep1", "Dep2", "Dep1"]>
>();
expectTypeOf(injectedCtor).not.toEqualTypeOf<
	//prettier-ignore
	//@ts-expect-error
	TaggedConstructor<Invariants, typeof ServiceFactory, ["Dep0", "Dep2", "Dep1"]>
>();
expectTypeOf(injectedCtor).branded.toEqualTypeOf<
	//prettier-ignore
	//@ts-expect-error
	TaggedConstructor<InvariantsWithoutDep0, typeof ServiceClass, ["Dep0", "Dep2", "Dep1"]>
>();

const injectedFactory = inject.factory(ServiceFactory, [
	"Dep0",
	"Dep2",
	"Dep1",
]);
expectTypeOf(injectedFactory).toEqualTypeOf<
	TaggedFactory<Invariants, typeof ServiceFactory, ["Dep0", "Dep2", "Dep1"]>
>();

const injectedAsyncFactory = inject.factory(ServicePromiseFactory, [
	"Dep0",
	"Dep2",
	"Dep1",
]);
expectTypeOf(injectedAsyncFactory).toEqualTypeOf<
	TaggedFactory<
		Invariants,
		typeof ServicePromiseFactory,
		["Dep0", "Dep2", "Dep1"]
	>
>();
