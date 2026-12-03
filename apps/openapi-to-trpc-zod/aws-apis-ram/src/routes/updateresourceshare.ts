import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateResourceShareResponseSchema } from '../components'

const t = initTRPC.create()

export const updateresourceshareRouter = t.router({
  postUpdateresourceshare: t.procedure
    .input(
      z.object({
        resourceShareArn: z
          .string()
          .meta({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to modify.',
          }),
        name: z
          .string()
          .meta({
            description:
              'If specified, the new name that you want to attach to the resource share.',
          })
          .exactOptional(),
        allowExternalPrincipals: z
          .boolean()
          .meta({
            description:
              'Specifies whether principals outside your organization in Organizations can be associated with a resource share.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .meta({
            description:
              '<p>Specifies a unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This lets you safely retry the request without accidentally performing the same operation a second time. Passing the same value to a later call to an operation requires that you also pass the same value for all other parameters. We recommend that you use a <a href="https://wikipedia.org/wiki/Universally_unique_identifier">UUID type of value.</a>.</p> <p>If you don\'t provide this value, then Amazon Web Services generates a random one for you.</p> <p>If you retry the operation with the same <code>ClientToken</code>, but with different parameters, the retry fails with an <code>IdempotentParameterMismatch</code> error.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateResourceShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
