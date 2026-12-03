import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const GetComponentComponentBuildVersionArnRouter = t.router({
  getGetComponentComponentBuildVersionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          componentBuildVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/(?:(?:([0-9]+|x)\.([0-9]+|x)\.([0-9]+|x))|(?:[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetComponentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
