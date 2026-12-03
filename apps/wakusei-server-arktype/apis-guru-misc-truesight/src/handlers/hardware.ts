import { os } from '@orpc/server'
import { type } from 'arktype'

export const postHardwareActionsDeviceIdCollectNow = os
  .route({
    method: 'POST',
    path: '/hardware/actions/{deviceId}/collect-now',
    tags: ['Actions'],
    summary: 'Triggers a new collect on a specific device.',
    description:
      'You need to provide the <b>Device ID</b> and <b>Monitor Class</b> parameters to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> of a device.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      monitorClass: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareActionsDeviceIdRediscover = os
  .route({
    method: 'POST',
    path: '/hardware/actions/{deviceId}/rediscover',
    tags: ['Actions'],
    summary: 'Triggers a new discovery on a specific device.',
    description:
      'You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareActionsDeviceIdReinitialize = os
  .route({
    method: 'POST',
    path: '/hardware/actions/{deviceId}/reinitialize',
    tags: ['Actions'],
    summary: "Sends a 'Reinitialize KM' command.",
    description:
      "Launches a 'Reinitialize KM' command for the following parameters:<br>- resetDiscoveryAndPollingIntervals<br>- resetAlertAfterNTimes<br>- resetAlertActions<br>- resetOtherA<br>- resetSettings<br>- resetDebugMode<br>- resetRemovedPausedObjectList<br>- resetReportSettings<br>- resetJavaSettings<br>- resetThresholds<br><br>You need to provide the <b>Device ID</b> to identify the device:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of a device.",
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'resetAlertActions?': type('0 | 1').describe(
        'When set to <em>1</em>, removes all manually set Alert Actions and reverts to basic default actions i.e. trigger a PATROL event and annotate a parameter graph.',
      ),
      'resetAlertAfterNTimes?': type('0 | 1').describe(
        'When set to <em>1</em>, resets the number of times thresholds can be breached before triggering an alert to their default values (1 time) for numeric, discrete, connector status and present parameters.',
      ),
      'resetDebugMode?': type('0 | 1').describe(
        'When set to <em>1</em>, deactivates the debug mode when it was manually enabled.',
      ),
      'resetDiscoveryAndPollingIntervals?': type('0 | 1').describe(
        'When set to <em>1</em>, removes all user-defined frequencies for discovery and polling processes to their default values (respectively 1 hour and 2 minutes).',
      ),
      'resetJavaSettings?': type('0 | 1').describe(
        'When set to <em>1</em>, removes the custom Java settings (path and credentials). The KM will try to automatically find a suitable JRE.',
      ),
      'resetOtherAlertSettings?': type('0 | 1').describe(
        'When set to <em>1</em>, reverts any manually performed configuration changes to the default Hardware Sentry values.',
      ),
      'resetRemovedPausedObjectList?': type('0 | 1').describe(
        'When set to <em>1</em>, reactivates the monitoring of all paused or removed objects.',
      ),
      'resetReportSettings?': type('0 | 1').describe(
        'When set to <em>1</em>, clears the report schedule.',
      ),
      'resetThresholds?': type('0 | 1').describe('When set to <em>1</em>, resets all thresholds.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareActionsDeviceIdRemove = os
  .route({
    method: 'POST',
    path: '/hardware/actions/{deviceId}/remove',
    tags: ['Actions'],
    summary: 'Removes a specific instance from the monitoring environment.',
    description:
      'You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the Monitor SID).',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      monitorClass: type('string'),
      monitorSid: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postHardwareActionsDeviceIdResetErrorCount = os
  .route({
    method: 'POST',
    path: '/hardware/actions/{deviceId}/reset-error-count',
    tags: ['Actions'],
    summary: 'Resets the Error Count parameter.',
    description:
      'Sets the Error Count parameter to 0.<br><br>You need to provide the <b>Device ID</b>, the <b>Monitor Class</b> and the <b>Monitor SID</b> parameters:<br>- Use the <b>/hardware/devices</b> service in the <b>Device</b> section to retrieve the <b>Device ID</b> of any device.<br>- Use the <b>/hardware/device-monitors/{deviceId}</b> service in the <b>Device</b> section to retrieve the <b>Monitor Class</b> and the <b>Monitor SID</b> for a device.<br><br>(Example:"path":"/MS_HW_MAIN/10025150" where <em>MS_HW_MAIN</em> is the Monitor Class and <em>10025150</em> is the monitorSid).',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      monitorClass: type('string'),
      monitorSid: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareApplications = os
  .route({
    method: 'GET',
    path: '/hardware/applications',
    tags: ['Applications'],
    summary: 'Gets summarized information about all monitored applications.',
    description: 'Lists all the available ApplicationSummary instances.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': type("'asc' | 'desc'"),
      'sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/hardware/applications/{applicationId}',
    tags: ['Applications'],
    summary: 'Gets detailed information for a specific application.',
    description:
      'You need to provide an <b>Application ID</b>:<br>- use the <b>hardware/applications</b> service to retrieve all available application IDs.',
    successDescription: 'Successful operation',
  })
  .input(type({ applicationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDeviceMonitorsDeviceId = os
  .route({
    method: 'GET',
    path: '/hardware/device-monitors/{deviceId}',
    tags: ['Devices'],
    summary: 'Gets the Monitors for a specific device.',
    description:
      'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevices = os
  .route({
    method: 'GET',
    path: '/hardware/devices',
    tags: ['Devices'],
    summary: 'Gets summarized information about all monitored devices.',
    description:
      'Lists the available DeviceSummary instances.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': type("'asc' | 'desc'"),
      'sort?': type('string'),
      'groupId?': type('string'),
      'applicationId?': type('string'),
      'serviceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevicesSummary = os
  .route({
    method: 'GET',
    path: '/hardware/devices-summary',
    tags: ['Devices'],
    summary: 'Gets overall information for all devices.',
    description: 'Lists the GlobalSummary instance for all the monitored devices.',
    successDescription: 'Successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/hardware/devices/{deviceId}',
    tags: ['Devices'],
    summary: 'Gets detailed information about a specific device.',
    description:
      'You need to provide a <b>Device ID</b>:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevicesDeviceIdAgent = os
  .route({
    method: 'GET',
    path: '/hardware/devices/{deviceId}/agent',
    tags: ['Devices'],
    summary: 'Gets detailed information about an Agent.',
    description:
      'You need to provide a <b>Device ID</b> to retrieve detailed information about the Agent that Monitors the device:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevicesDeviceIdAgentDevices = os
  .route({
    method: 'GET',
    path: '/hardware/devices/{deviceId}/agent-devices',
    tags: ['Devices'],
    summary: 'Gets a list of all the devices monitored by an Agent.',
    description:
      'You need to provide the <b>Device ID</b> of a device to retrieve any other devices monitored by the same Agent:<br>-use the <b>hardware/devices</b> service to get all available device IDs.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareDevicesDeviceIdParameterHistory = os
  .route({
    method: 'GET',
    path: '/hardware/devices/{deviceId}/parameter-history',
    tags: ['Devices'],
    summary: 'Gets data history for a parameter of a specific device over a given period.',
    description:
      'You need to provide the <b>Device ID</b>, <b>Parameter Name</b>, <b>Monitor Type</b> and <b>Monitor SID</b>:<br>- use the <b>hardware/devices</b> service to get all available device IDs<br>- use the <b>/hardware/device-monitors/{deviceId}</b> to get the parameter name, the Monitor type and the Monitor SID.<br><br>Finally, define the period for which you wish to retrieve data history.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      parameterName: type('string'),
      monitorType: type('string'),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'monitorSid?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareEnergyUsageDeviceId = os
  .route({
    method: 'GET',
    path: '/hardware/energy-usage/{deviceId}',
    tags: ['Devices'],
    summary: 'Gets the energy usage for a specific device and a given period.',
    description:
      'You need to provide the device ID:<br>- use the <b>hardware/devices</b> service to get all available device IDs.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      deviceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rollPeriod?': type("'ONE_DAY' | 'ONE_WEEK' | 'ONE_MONTH' | 'SIX_MONTHS' | 'ONE_YEAR'"),
      'basis?': type("'MONTHLY' | 'DAILY' | 'HOURLY'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareGroups = os
  .route({
    method: 'GET',
    path: '/hardware/groups',
    tags: ['Groups'],
    summary: 'Gets all group summaries.',
    description: 'Lists the available GroupSummary instances.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': type("'asc' | 'desc'"),
      'sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/hardware/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Gets detailed information about a specific group.',
    description:
      'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.',
    successDescription: 'Successful operation',
  })
  .input(type({ groupId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putHardwareGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/hardware/groups/{groupId}',
    tags: ['Groups'],
    summary: 'Updates the values of the energy footprint parameter for a specific group.',
    description:
      'You need to provide a <b>Device ID</b>:<br>- use the <b>hardware/groups</b> service to get all available group ID.<br><br>If the ID is <em>"global"</em>, then the group being updated is the GlobalSummary.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      groupId: type('string'),
      'co2Emission?': type('number').describe(
        'Updates the CO<sub>2</sub> emission (unit: kg/kWh).',
      ),
      'energyCost?': type('number').describe('Updates the electricity rate (unit: $/kWh).'),
      'groupNameFilter?': type('string').describe(
        'Updates the regular expression used to filter the groups for which the power consumption should be reported.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareHeatingMarginDevices = os
  .route({
    method: 'GET',
    path: '/hardware/heating-margin-devices',
    tags: ['Devices'],
    summary: 'Gets the heating margin values for each monitored device, when available.',
    description:
      'If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'covered?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': type("'asc' | 'desc'"),
      'sort?': type('string'),
      'groupId?': type('string'),
      'applicationId?': type('string'),
      'serviceId?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareHistory = os
  .route({
    method: 'GET',
    path: '/hardware/history',
    tags: ['Historical Data'],
    summary: 'Gets historical data for a specific group, application or service.',
    description:
      'Gets the historical data for a specific group, application or service, for a given period.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'groupId?': type('string'),
      'applicationId?': type('string'),
      'serviceId?': type('string'),
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareSearchDevices = os
  .route({
    method: 'GET',
    path: '/hardware/search-devices',
    tags: ['Devices'],
    summary: 'Searches devices by name, model, manufacturer or serial number.',
    description:
      'Gets the DeviceSummary instances whose name, model, manufacturer or serial number match the specified criteria.<br><br>If a parent ID (group ID, application ID, or service ID) is provided, the function narrows down the devices list to those attached to the specified parent:<br>- use the <b>hardware/groups</b> service in the <b>Groups</b> section to get all available group IDs.<br>- use the <b>hardware/applications</b> service in the <b>Applications</b> section to get all available application IDs.<br>- use the <b>hardware/services</b> service in the <b>Services</b> section to get all available service IDs.<br><br><b>Note</b>: At most, one parent ID is taken into account according to this order of precedence:<ol><li>group ID</li><li>application ID</li><li>service ID</li></ol>',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      searchTerms: type('string'),
      'groupId?': type('string'),
      'applicationId?': type('string'),
      'serviceId?': type('string'),
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareServices = os
  .route({
    method: 'GET',
    path: '/hardware/services',
    tags: ['Services'],
    summary: 'Gets summarized information about all monitored services.',
    description: 'Lists the available ServiceSummary instances.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'page?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'direction?': type("'asc' | 'desc'"),
      'sort?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareServicesServiceId = os
  .route({
    method: 'GET',
    path: '/hardware/services/{serviceId}',
    tags: ['Services'],
    summary: 'Gets detailed information about a specific service.',
    description:
      'You need to provide a <b>Service ID</b> ID :<br>- use the <b>hardware/services</b> service to get all available service IDs.',
    successDescription: 'Successful operation',
  })
  .input(type({ serviceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
