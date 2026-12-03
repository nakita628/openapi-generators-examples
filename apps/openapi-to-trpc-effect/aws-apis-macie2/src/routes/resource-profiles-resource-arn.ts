import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResourceProfileResponseSchema,
  UpdateResourceProfileResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesResourceArnRouter = t.router({
  getResourceProfilesResourceArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetResourceProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String,
          sensitivityScoreOverride: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResourceProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
