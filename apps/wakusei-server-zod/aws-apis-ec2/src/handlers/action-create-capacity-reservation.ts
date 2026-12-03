import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateCapacityReservation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCapacityReservation',
    description:
      '<p>Creates a new Capacity Reservation with the specified attributes.</p> <p>Capacity Reservations enable you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any duration. This gives you the flexibility to selectively add capacity reservations and still get the Regional RI discounts for that usage. By creating Capacity Reservations, you ensure that you always have access to Amazon EC2 capacity when you need it, for as long as you need it. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html">Capacity Reservations</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Your request to create a Capacity Reservation could fail if Amazon EC2 does not have sufficient capacity to fulfill the request. If your request fails due to Amazon EC2 capacity constraints, either try again at a later time, try in a different Availability Zone, or request a smaller capacity reservation. If your application is flexible across instance types and sizes, try to create a Capacity Reservation with different instance attributes.</p> <p>Your request could also fail if the requested quantity exceeds your On-Demand Instance limit for the selected instance type. If your request fails due to limit constraints, increase your On-Demand Instance limit for the required instance type and try again. For more information about increasing your instance limits, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html">Amazon EC2 Service Quotas</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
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
      InstanceCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      EbsOptimized: z.stringbool().exactOptional(),
      EphemeralStorage: z.stringbool().exactOptional(),
      EndDate: z.iso.datetime({ offset: true }).exactOptional(),
      EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
      InstanceMatchCriteria: z.enum(['open', 'targeted']).exactOptional(),
      TagSpecifications: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCapacityReservation = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCapacityReservation',
    description:
      '<p>Creates a new Capacity Reservation with the specified attributes.</p> <p>Capacity Reservations enable you to reserve capacity for your Amazon EC2 instances in a specific Availability Zone for any duration. This gives you the flexibility to selectively add capacity reservations and still get the Regional RI discounts for that usage. By creating Capacity Reservations, you ensure that you always have access to Amazon EC2 capacity when you need it, for as long as you need it. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html">Capacity Reservations</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Your request to create a Capacity Reservation could fail if Amazon EC2 does not have sufficient capacity to fulfill the request. If your request fails due to Amazon EC2 capacity constraints, either try again at a later time, try in a different Availability Zone, or request a smaller capacity reservation. If your application is flexible across instance types and sizes, try to create a Capacity Reservation with different instance attributes.</p> <p>Your request could also fail if the requested quantity exceeds your On-Demand Instance limit for the selected instance type. If your request fails due to limit constraints, increase your On-Demand Instance limit for the required instance type and try again. For more information about increasing your instance limits, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html">Amazon EC2 Service Quotas</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateCapacityReservation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
