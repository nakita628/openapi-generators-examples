import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationRouter = t.router({
  getActionCreateCapacityReservation: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        InstanceType: v.string(),
        InstancePlatform: v.picklist([
          'Linux/UNIX',
          'Red Hat Enterprise Linux',
          'SUSE Linux',
          'Windows',
          'Windows with SQL Server',
          'Windows with SQL Server Enterprise',
          'Windows with SQL Server Standard',
          'Windows with SQL Server Web',
          'Linux with SQL Server Standard',
          'Linux with SQL Server Web',
          'Linux with SQL Server Enterprise',
          'RHEL with SQL Server Standard',
          'RHEL with SQL Server Enterprise',
          'RHEL with SQL Server Web',
          'RHEL with HA',
          'RHEL with HA and SQL Server Standard',
          'RHEL with HA and SQL Server Enterprise',
        ]),
        AvailabilityZone: v.optional(v.string()),
        AvailabilityZoneId: v.optional(v.string()),
        Tenancy: v.optional(v.picklist(['default', 'dedicated'])),
        InstanceCount: v.pipe(v.number(), v.integer()),
        EbsOptimized: v.optional(v.boolean()),
        EphemeralStorage: v.optional(v.boolean()),
        EndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndDateType: v.optional(v.picklist(['unlimited', 'limited'])),
        InstanceMatchCriteria: v.optional(v.picklist(['open', 'targeted'])),
        TagSpecifications: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        OutpostArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/),
          ),
        ),
        PlacementGroupArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws([a-z-]+)?:ec2:[a-z\d-]+:\d{12}:placement-group\/([^\s].+[^\s]){1,255}$/,
            ),
          ),
        ),
        Action: v.literal('CreateCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservation: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateCapacityReservation'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
