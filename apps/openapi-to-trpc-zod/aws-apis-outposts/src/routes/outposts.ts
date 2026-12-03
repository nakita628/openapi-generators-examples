import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetStateSchema,
  AvailabilityZoneIdSchema,
  AvailabilityZoneSchema,
  CreateOutpostOutputSchema,
  DeleteOutpostOutputSchema,
  GetOutpostInstanceTypesOutputSchema,
  GetOutpostOutputSchema,
  HostIdSchema,
  LifeCycleStatusSchema,
  ListAssetsOutputSchema,
  ListOutpostsOutputSchema,
  TagValueSchema,
  UpdateOutpostOutputSchema,
} from '../components'

const t = initTRPC.create()

export const outpostsRouter = t.router({
  getOutposts: t.procedure
    .input(
      z.object({
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        LifeCycleStatusFilter: z.array(LifeCycleStatusSchema).min(1).max(5).exactOptional(),
        AvailabilityZoneFilter: z.array(AvailabilityZoneSchema).min(1).max(5).exactOptional(),
        AvailabilityZoneIdFilter: z.array(AvailabilityZoneIdSchema).min(1).max(5).exactOptional(),
      }),
    )
    .output(ListOutpostsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOutposts: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' }),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SiteId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:site\/)?(os-[a-f0-9]{17})$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the site.' }),
        AvailabilityZone: z
          .string()
          .regex(/^([a-zA-Z]+-){1,3}([a-zA-Z]+)?(\d+[a-zA-Z]?)?$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The Availability Zone.' })
          .exactOptional(),
        AvailabilityZoneId: z
          .string()
          .regex(/^[a-zA-Z]+\d-[a-zA-Z]+\d$/)
          .min(1)
          .max(255)
          .meta({ description: 'The ID of the Availability Zone.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags to apply to the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    )
    .output(CreateOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostId: t.procedure
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    )
    .output(GetOutpostOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOutpostsOutpostId: t.procedure
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
      }),
    )
    .output(DeleteOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOutpostsOutpostId: t.procedure
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        Name: z
          .string()
          .regex(/^[\S ]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the Outpost.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/^[\S ]*$/)
          .min(0)
          .max(1000)
          .meta({ description: 'The description of the Outpost.' })
          .exactOptional(),
        SupportedHardwareType: z
          .enum(['RACK', 'SERVER'])
          .meta({ description: ' The type of hardware for this Outpost. ' })
          .exactOptional(),
      }),
    )
    .output(UpdateOutpostOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdInstanceTypes: t.procedure
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
      }),
    )
    .output(GetOutpostInstanceTypesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOutpostsOutpostIdAssets: t.procedure
    .input(
      z.object({
        OutpostId: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180),
        HostIdFilter: z.array(HostIdSchema).exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'The maximum page size.' })
          .exactOptional(),
        NextToken: z
          .string()
          .regex(/^(\d+)##(\S+)$/)
          .min(1)
          .max(2048)
          .meta({ description: 'The pagination token.' })
          .exactOptional(),
        StatusFilter: z.array(AssetStateSchema).min(1).max(2).exactOptional(),
      }),
    )
    .output(ListAssetsOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
