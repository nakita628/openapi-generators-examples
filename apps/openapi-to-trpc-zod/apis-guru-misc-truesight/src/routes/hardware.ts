import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  postHardwareActionsDeviceIdCollectNow: t.procedure
    .input(z.object({ deviceId: z.int32(), monitorClass: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRediscover: t.procedure
    .input(z.object({ deviceId: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdReinitialize: t.procedure
    .input(
      z.object({
        deviceId: z.int32(),
        resetAlertActions: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
            examples: [1],
          })
          .exactOptional(),
        resetAlertAfterNTimes: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
            examples: [1],
          })
          .exactOptional(),
        resetDebugMode: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
            examples: [1],
          })
          .exactOptional(),
        resetDiscoveryAndPollingIntervals: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
            examples: [1],
          })
          .exactOptional(),
        resetJavaSettings: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
            examples: [1],
          })
          .exactOptional(),
        resetOtherAlertSettings: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
            examples: [1],
          })
          .exactOptional(),
        resetRemovedPausedObjectList: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
            examples: [1],
          })
          .exactOptional(),
        resetReportSettings: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description: 'When set to <em>1</em>, clears the report schedule.',
            examples: [1],
          })
          .exactOptional(),
        resetThresholds: z
          .union([z.literal(0), z.literal(1)])
          .meta({ description: 'When set to <em>1</em>, resets all thresholds.', examples: [1] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRemove: t.procedure
    .input(z.object({ deviceId: z.int32(), monitorClass: z.string(), monitorSid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdResetErrorCount: t.procedure
    .input(z.object({ deviceId: z.int32(), monitorClass: z.string(), monitorSid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplications: t.procedure
    .input(
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplicationsApplicationId: t.procedure
    .input(z.object({ applicationId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDeviceMonitorsDeviceId: t.procedure
    .input(z.object({ deviceId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevices: t.procedure
    .input(
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesSummary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHardwareDevicesDeviceId: t.procedure.input(z.object({ deviceId: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHardwareDevicesDeviceIdAgent: t.procedure
    .input(z.object({ deviceId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgentDevices: t.procedure
    .input(z.object({ deviceId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdParameterHistory: t.procedure
    .input(
      z.object({
        deviceId: z.int32(),
        parameterName: z.string(),
        monitorType: z.string(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        monitorSid: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareEnergyUsageDeviceId: t.procedure
    .input(
      z.object({
        deviceId: z.int32(),
        rollPeriod: z
          .enum(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR'])
          .default('ONE_DAY')
          .exactOptional(),
        basis: z.enum(['MONTHLY', 'DAILY', 'HOURLY']).default('HOURLY').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroups: t.procedure
    .input(
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroupsGroupId: t.procedure.input(z.object({ groupId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putHardwareGroupsGroupId: t.procedure
    .input(
      z.object({
        groupId: z.string(),
        co2Emission: z
          .number()
          .meta({
            description: 'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
            examples: [0.3],
          })
          .exactOptional(),
        energyCost: z
          .number()
          .meta({ description: 'Updates the electricity rate (unit: $/kWh).', examples: [0.3] })
          .exactOptional(),
        groupNameFilter: z
          .string()
          .meta({
            description:
              'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
            examples: ['Group [0-9]+'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHeatingMarginDevices: t.procedure
    .input(
      z.object({
        covered: z.boolean().default(true).exactOptional(),
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHistory: t.procedure
    .input(
      z.object({
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareSearchDevices: t.procedure
    .input(
      z.object({
        searchTerms: z.string(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServices: t.procedure
    .input(
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z.int32().default(100).exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServicesServiceId: t.procedure.input(z.object({ serviceId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
