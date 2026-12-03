import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sksClusterKubeconfigRouter = t.router({
  postSksClusterKubeconfigId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ttl: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({
            description:
              'Validity in seconds of the Kubeconfig user certificate (default: 30 days)',
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
          }),
        groups: z
          .array(z.string())
          .meta({
            description:
              'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
          }),
      }),
    )
    .output(z.object({ kubeconfig: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
