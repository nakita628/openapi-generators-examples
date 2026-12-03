import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationRouter = t.router({
  getActionCreateCapacityReservation: t.procedure
    .input(
      z.object({
        ClientToken: z.string().exactOptional(),
        InstanceType: z.string(),
        InstancePlatform: z.enum([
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
        AvailabilityZone: z.string().exactOptional(),
        AvailabilityZoneId: z.string().exactOptional(),
        Tenancy: z.enum(['default', 'dedicated']).exactOptional(),
        InstanceCount: z.int(),
        EbsOptimized: z.boolean().exactOptional(),
        EphemeralStorage: z.boolean().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
        InstanceMatchCriteria: z.enum(['open', 'targeted']).exactOptional(),
        TagSpecifications: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        OutpostArn: z
          .string()
          .regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/)
          .exactOptional(),
        PlacementGroupArn: z
          .string()
          .regex(/^arn:aws([a-z-]+)?:ec2:[a-z\d-]+:\d{12}:placement-group\/([^\s].+[^\s]){1,255}$/)
          .exactOptional(),
        Action: z.literal('CreateCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservation: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateCapacityReservation'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
