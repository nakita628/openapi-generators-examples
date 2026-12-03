import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationS3RequestSchema, CreateLocationS3ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationS3Router = t.router({
  postXAmzTargetFmrsServiceCreateLocationS3: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationS3RequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationS3ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
