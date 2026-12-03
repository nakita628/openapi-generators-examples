import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const RegisterResourceRouter = t.router({
  postRegisterResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String.annotate({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to register.',
          }),
          UseServiceLinkedRole: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
            }),
          ),
          RoleArn: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/arn:aws:iam::[0-9]*:role\/.*/)).annotate({
              description: 'The identifier for the role that registers the resource.',
            }),
          ),
          WithFederation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not the resource is a federated resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
