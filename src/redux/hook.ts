import { useDispatch, useSelector } from "react-redux";
import type { RootState, store } from "./store";

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();