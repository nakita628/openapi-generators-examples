import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegisterResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const RegisterResourceRouter = t.router({
  postRegisterResource: t.procedure
    .input(
      z.object({
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource that you want to register.',
          }),
        UseServiceLinkedRole: z
          .boolean()
          .meta({
            description:
              '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
          })
          .exactOptional(),
        RoleArn: z
          .string()
          .regex(/arn:aws:iam::[0-9]*:role\/.*/)
          .meta({ description: 'The identifier for the role that registers the resource.' })
          .exactOptional(),
        WithFederation: z
          .boolean()
          .meta({ description: 'Whether or not the resource is a federated resource.' })
          .exactOptional(),
      }),
    )
    .output(RegisterResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
