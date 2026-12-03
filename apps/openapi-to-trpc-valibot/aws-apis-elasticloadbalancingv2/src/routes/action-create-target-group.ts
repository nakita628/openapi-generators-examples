import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GrpcCodeSchema, HttpCodeSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTargetGroupRouter = t.router({
  getActionCreateTargetGroup: t.procedure
    .input(
      v.object({
        Name: v.string(),
        Protocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        ProtocolVersion: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))),
        VpcId: v.optional(v.string()),
        HealthCheckProtocol: v.optional(
          v.picklist(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
        ),
        HealthCheckPort: v.optional(v.string()),
        HealthCheckEnabled: v.optional(v.boolean()),
        HealthCheckPath: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        HealthCheckIntervalSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(300)),
        ),
        HealthCheckTimeoutSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(120)),
        ),
        HealthyThresholdCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10)),
        ),
        UnhealthyThresholdCount: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10)),
        ),
        Matcher: v.optional(
          v.pipe(
            v.partial(
              v.object({
                HttpCode: v.intersect([
                  HttpCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                    ),
                  ),
                ]),
                GrpcCode: v.intersect([
                  GrpcCodeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
            ),
          ),
        ),
        TargetType: v.optional(v.picklist(['instance', 'ip', 'lambda', 'alb'])),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.minLength(1))),
        IpAddressType: v.optional(v.picklist(['ipv4', 'ipv6'])),
        Action: v.literal('CreateTargetGroup'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTargetGroup: t.procedure
    .input(v.object({ Action: v.literal('CreateTargetGroup'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
