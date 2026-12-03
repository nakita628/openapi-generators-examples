import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReuseOnScaleInSchema } from '../components'

const t = initTRPC.create()

export const ActionPutWarmPoolRouter = t.router({
  getActionPutWarmPool: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        MaxGroupPreparedCapacity: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1))),
        MinSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        PoolState: v.optional(v.picklist(['Stopped', 'Running', 'Hibernated'])),
        InstanceReusePolicy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ReuseOnScaleIn: v.intersect([
                  ReuseOnScaleInSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies whether instances in the Auto Scaling group can be returned to the warm pool on scale in. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Describes an instance reuse policy for a warm pool. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
            ),
          ),
        ),
        Action: v.literal('PutWarmPool'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutWarmPool: t.procedure
    .input(v.object({ Action: v.literal('PutWarmPool'), Version: v.literal('2011-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
