import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReuseOnScaleInSchema } from '../components'

const t = initTRPC.create()

export const ActionPutWarmPoolRouter = t.router({
  getActionPutWarmPool: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        MaxGroupPreparedCapacity: z.int().min(-1).exactOptional(),
        MinSize: z.int().min(0).exactOptional(),
        PoolState: z.enum(['Stopped', 'Running', 'Hibernated']).exactOptional(),
        InstanceReusePolicy: z
          .object({
            ReuseOnScaleIn: z
              .intersection(
                ReuseOnScaleInSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
          })
          .exactOptional(),
        Action: z.literal('PutWarmPool'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutWarmPool: t.procedure
    .input(z.object({ Action: z.literal('PutWarmPool'), Version: z.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
