import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveTagsFromResourceInputSchema,
  RemoveTagsFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RemoveTagsFromResourceRouter = t.router({
  postXAmzTargetStorageGateway20130630RemoveTagsFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTagsFromResourceInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveTagsFromResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
