import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { Item } from "../models/item"
import { computed, inject } from "@angular/core";
import {ProductServcies} from "../services/products.service";

type CartState = {
    items: Item[];
    isLoading: boolean;
    error: string | null;
}
let service=new ProductServcies( null as any);
export const cartStore = signalStore(
    {
        providedIn: 'root'
    },
    withState<CartState>({
        items: [],
        isLoading: false,
        error: null
    }),

    withComputed(({ items }) => ({
        itemsCount: computed(() => items().length),
    }
    )),

    // Add withMethods to introduce a function for populating the store
    withMethods((store, itemService = inject(ProductServcies)) => ({
        loadItemsSync(): void {
            // 1. Set loading state
            patchState(store, { isLoading: true, error: null });
                const loadedItems = itemService.getProducts();
                patchState(store, {
                    items: loadedItems,
                    isLoading: false
                });
        }
    })),

    withHooks({
        onInit(store){
            store.loadItemsSync();
        }
    })
    
)
