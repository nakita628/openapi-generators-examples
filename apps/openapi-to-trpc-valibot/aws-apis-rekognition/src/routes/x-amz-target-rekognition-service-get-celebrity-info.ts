import { initTRPC, TRPCError } from '@trpc/server'
import { GetCelebrityInfoRequestSchema, GetCelebrityInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceGetCelebrityInfoRouter = t.router({
  postXAmzTargetRekognitionServiceGetCelebrityInfo: t.procedure
    .input(GetCelebrityInfoRequestSchema)
    .output(GetCelebrityInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
