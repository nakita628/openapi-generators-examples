import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateResourceRouter = t.router({
  postUpdateResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RoleArn: Schema.String.check(Schema.isPattern(/arn:aws:iam::[0-9]*:role\/.*/)).annotate({
            description: 'The new role to use for the given resource registered in Lake Formation.',
          }),
          ResourceArn: Schema.String.annotate({ description: 'The resource ARN.' }),
          WithFederation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the resource is a federated resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
