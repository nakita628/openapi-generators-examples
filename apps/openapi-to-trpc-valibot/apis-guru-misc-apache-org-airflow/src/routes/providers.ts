import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionInfoSchema, ProviderCollectionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .output(v.intersect([ProviderCollectionSchema, CollectionInfoSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
