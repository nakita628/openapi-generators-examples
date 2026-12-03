import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionInfoSchema, ProviderCollectionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .output(z.intersection(ProviderCollectionSchema, CollectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
