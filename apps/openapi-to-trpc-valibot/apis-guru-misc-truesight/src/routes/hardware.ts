import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  postHardwareActionsDeviceIdCollectNow: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        monitorClass: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRediscover: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdReinitialize: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        resetAlertActions: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetAlertAfterNTimes: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetDebugMode: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetDiscoveryAndPollingIntervals: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetJavaSettings: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetOtherAlertSettings: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetRemovedPausedObjectList: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetReportSettings: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description('When set to <em>1</em>, clears the report schedule.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        resetThresholds: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description('When set to <em>1</em>, resets all thresholds.'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdRemove: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        monitorClass: v.string(),
        monitorSid: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHardwareActionsDeviceIdResetErrorCount: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        monitorClass: v.string(),
        monitorSid: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplications: t.procedure
    .input(
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareApplicationsApplicationId: t.procedure
    .input(v.object({ applicationId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDeviceMonitorsDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevices: t.procedure
    .input(
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesSummary: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHardwareDevicesDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgent: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdAgentDevices: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareDevicesDeviceIdParameterHistory: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        parameterName: v.string(),
        monitorType: v.string(),
        from: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        monitorSid: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareEnergyUsageDeviceId: t.procedure
    .input(
      v.object({
        deviceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        rollPeriod: v.optional(
          v.picklist(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR']),
          'ONE_DAY',
        ),
        basis: v.optional(v.picklist(['MONTHLY', 'DAILY', 'HOURLY']), 'HOURLY'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroups: t.procedure
    .input(
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareGroupsGroupId: t.procedure.input(v.object({ groupId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putHardwareGroupsGroupId: t.procedure
    .input(
      v.object({
        groupId: v.string(),
        co2Emission: v.optional(
          v.pipe(
            v.number(),
            v.description('Updates the CO<sub>2</sub> emission (unit: kg/kWh).'),
            v.metadata({ examples: [0.3] }),
          ),
        ),
        energyCost: v.optional(
          v.pipe(
            v.number(),
            v.description('Updates the electricity rate (unit: $/kWh).'),
            v.metadata({ examples: [0.3] }),
          ),
        ),
        groupNameFilter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
            ),
            v.metadata({ examples: ['Group [0-9]+'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHeatingMarginDevices: t.procedure
    .input(
      v.object({
        covered: v.optional(v.boolean(), true),
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareHistory: t.procedure
    .input(
      v.partial(
        v.object({
          groupId: v.string(),
          applicationId: v.string(),
          serviceId: v.string(),
          from: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareSearchDevices: t.procedure
    .input(
      v.object({
        searchTerms: v.string(),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServices: t.procedure
    .input(
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHardwareServicesServiceId: t.procedure.input(v.object({ serviceId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
