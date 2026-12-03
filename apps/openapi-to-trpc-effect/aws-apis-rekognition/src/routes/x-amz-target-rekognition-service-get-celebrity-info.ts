import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCelebrityInfoRequestSchema, GetCelebrityInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetCelebrityInfoRouter = t.router({
  postXAmzTargetRekognitionServiceGetCelebrityInfo: t.procedure
    .input(Schema.toStandardSchemaV1(GetCelebrityInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCelebrityInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
