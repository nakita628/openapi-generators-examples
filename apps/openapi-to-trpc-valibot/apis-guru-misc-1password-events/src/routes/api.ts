import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CursorSchema,
  IntrospectionSchema,
  ItemUsageItemsSchema,
  ResetCursorSchema,
  SignInAttemptItemsSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAuthIntrospect: t.procedure.output(IntrospectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Itemusages: t.procedure
    .input(v.union([CursorSchema, ResetCursorSchema]))
    .output(ItemUsageItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Signinattempts: t.procedure
    .input(v.union([CursorSchema, ResetCursorSchema]))
    .output(SignInAttemptItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
