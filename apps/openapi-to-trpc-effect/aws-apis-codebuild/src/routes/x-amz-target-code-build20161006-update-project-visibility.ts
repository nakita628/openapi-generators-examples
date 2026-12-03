import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateProjectVisibilityInputSchema,
  UpdateProjectVisibilityOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006UpdateProjectVisibilityRouter = t.router({
  postXAmzTargetCodeBuild20161006UpdateProjectVisibility: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProjectVisibilityInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateProjectVisibilityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
