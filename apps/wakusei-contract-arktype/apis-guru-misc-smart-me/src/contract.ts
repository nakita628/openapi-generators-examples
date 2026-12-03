import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccessTokenToPutSchema,
  ActionInformationSchema,
  ActionToPostSchema,
  AdditionalDeviceInformationSchema,
  CustomDeviceToPostSchema,
  DeviceInPastSchema,
  DeviceSchema,
  DeviceToPostSchema,
  FolderDataSchema,
  FolderMenuConfigurationSchema,
  FolderMenuItemSchema,
  FolderSettingsSchema,
  MBusDataSchema,
  MeterFolderInformationSchema,
  MeterFolderInformationToPostSchema,
  ObjectSchema,
  PicoChargingDataSchema,
  PicoChargingHistoryDataSchema,
  PicoLoadmanagementGroupDtoSchema,
  PicoSettingsDtoSchema,
  RegisterRealtimeApiDataSchema,
  SmartMeDeviceConfigurationContainerSchema,
  SubUserDataSchema,
  UserSchema,
  VMeterToActivateSchema,
  VMeterToDeactivateSchema,
  ValuesDataSchema,
  VirtualTariffConsumptionDataSchema,
  VirtualTariffsOfFolderSchema,
} from './components'

export const contract = {
  putApiAccessToken: oc
    .route({
      method: 'PUT',
      path: '/api/AccessToken',
      tags: ['AccessToken'],
      summary: 'Creates a Access Token to write on a Card (e.g. NFC)',
      description: 'Creates a Access Token to write on a Card (e.g. NFC)',
    })
    .input(AccessTokenToPutSchema)
    .output(type('string')),
  getApiAccountLogin: oc
    .route({ method: 'GET', path: '/api/Account/login', tags: ['Account'] })
    .output(ObjectSchema),
  postApiAccountLogin: oc
    .route({ method: 'POST', path: '/api/Account/login', tags: ['Account'] })
    .output(ObjectSchema),
  postApiActions: oc
    .route({
      method: 'POST',
      path: '/api/Actions',
      tags: ['Actions'],
      summary: 'Set an action for the specified device.',
      description: 'Set an action for the specified device.',
      successStatus: 204,
    })
    .input(ActionToPostSchema),
  getApiActionsId: oc
    .route({
      method: 'GET',
      path: '/api/Actions/{id}',
      tags: ['Actions'],
      summary: 'Gets all available Actions of a Device',
      description: 'Gets all available Actions of a Device',
    })
    .input(type({ id: type('string') }))
    .output(type(ActionInformationSchema).array()),
  getApiAdditionalDeviceInformationId: oc
    .route({
      method: 'GET',
      path: '/api/AdditionalDeviceInformation/{id}',
      tags: ['AdditionalDeviceInformation'],
      summary: 'Gets the additional information (e.g. Firmware Version) about a device.',
      description: 'Gets the additional information (e.g. Firmware Version) about a device.',
    })
    .input(type({ id: type('string') }))
    .output(AdditionalDeviceInformationSchema),
  getApiCustomDevice: oc
    .route({
      method: 'GET',
      path: '/api/CustomDevice',
      tags: ['CustomDevice'],
      summary: 'Gets all Custom Devices',
      description: 'Gets all Devices',
    })
    .output(type(CustomDeviceToPostSchema).array()),
  postApiCustomDevice: oc
    .route({
      method: 'POST',
      path: '/api/CustomDevice',
      tags: ['CustomDevice'],
      summary: "Creates or updates a Custom Device or updates it's values.",
      description:
        "Creates or updates a Custom Device or updates it's values.\r\n            A Custom Device can be any device that like to add some measurement values to the smart-me Cloud.\r\n            Only use a custom device for all non meters.\r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
    })
    .input(CustomDeviceToPostSchema)
    .output(CustomDeviceToPostSchema),
  getApiCustomDeviceId: oc
    .route({
      method: 'GET',
      path: '/api/CustomDevice/{id}',
      tags: ['CustomDevice'],
      summary: "Gets a Custom Device by it's ID",
      description: "Gets a Device by it's ID",
    })
    .input(type({ id: type('string') }))
    .output(CustomDeviceToPostSchema),
  getApiDeviceBySerial: oc
    .route({
      method: 'GET',
      path: '/api/DeviceBySerial',
      tags: ['DeviceBySerial'],
      summary: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
      description: 'Gets a Device by it\'s Serial Number. The Serial is the part before the "-".',
    })
    .input(
      type({
        serial: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(DeviceSchema),
  getApiDevices: oc
    .route({
      method: 'GET',
      path: '/api/Devices',
      tags: ['Devices'],
      summary: 'Gets all Devices',
      description: 'Gets all Devices',
    })
    .output(type(DeviceSchema).array()),
  postApiDevices: oc
    .route({
      method: 'POST',
      path: '/api/Devices',
      tags: ['Devices'],
      summary: "Creates or updates a Device or updates it's values.",
      description:
        "Creates or updates a Device or updates it's values. \r\n            For a new device leave the ID empty. To create a device you have to set the DeviceEnergyType.\r\n            To update values, add the ID of the device and the values you like to set.  (See the Data Type Model for more Information)",
    })
    .input(DeviceToPostSchema)
    .output(DeviceToPostSchema),
  getApiDevicesId: oc
    .route({
      method: 'GET',
      path: '/api/Devices/{id}',
      tags: ['Devices'],
      summary: "Gets a Device by it's ID",
      description: "Gets a Device by it's ID",
    })
    .input(type({ id: type('string') }))
    .output(DeviceSchema),
  putApiDevicesId: oc
    .route({
      method: 'PUT',
      path: '/api/Devices/{id}',
      tags: ['Devices'],
      summary:
        'Updates the On/Off Switch on a device. \r\n            For new implementations please use the "actions" command',
      description:
        'Updates the On/Off Switch on a device\r\n            For new implementations please use the "actions" command',
    })
    .input(
      type({
        id: type('string'),
        switchState: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'switchNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ObjectSchema),
  getApiDevicesByEnergy: oc
    .route({
      method: 'GET',
      path: '/api/DevicesByEnergy',
      tags: ['DevicesByEnergy'],
      summary: 'Gets all Devices for an Energy Type',
      description: 'Gets all Devices for an Energy Type',
    })
    .input(
      type({
        meterEnergyType: type(
          "'MeterTypeUnknown' | 'MeterTypeElectricity' | 'MeterTypeWater' | 'MeterTypeGas' | 'MeterTypeHeat' | 'MeterTypeHCA' | 'MeterTypeAllMeters' | 'MeterTypeTemperature' | 'MeterTypeMBusGateway' | 'MeterTypeRS485Gateway' | 'MeterTypeCustomDevice' | 'MeterTypeCompressedAir' | 'MeterTypeSolarLog' | 'MeterTypeVirtualMeter' | 'MeterTypeWMBusGateway'",
        ),
      }),
    )
    .output(type(DeviceSchema).array()),
  getApiDevicesBySubType: oc
    .route({
      method: 'GET',
      path: '/api/DevicesBySubType',
      tags: ['DevicesBySubType'],
      summary: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
      description: "Gets all Devices by it's Sub Type (e.g. E-Charging Station)",
    })
    .input(
      type({
        meterSubType: type(
          "'MeterSubTypeUnknown' | 'MeterSubTypeCold' | 'MeterSubTypeHeat' | 'MeterSubTypeChargingStation' | 'MeterSubTypeElectricity' | 'MeterSubTypeWater' | 'MeterSubTypeGas' | 'MeterSubTypeElectricityHeat' | 'MeterSubTypeTemperature' | 'MeterSubTypeVirtualBattery'",
        ),
      }),
    )
    .output(type(DeviceSchema).array()),
  getApiFastSendDeviceValuesId: oc
    .route({
      method: 'GET',
      path: '/api/FastSendDeviceValues/{id}',
      tags: ['FastSendDeviceValues'],
      summary:
        "Force a device to send the data every second (if supported). This for about 30s.\r\n            Don't use this call to force a device to send the data every second for a longer time.",
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getApiFolderId: oc
    .route({
      method: 'GET',
      path: '/api/Folder/{id}',
      tags: ['Folder'],
      summary: 'Gets the Values for a folder or a meter',
      description: 'Gets the Values for a folder or a meter',
    })
    .input(type({ id: type('string') }))
    .output(FolderDataSchema),
  getApiFolderMenu: oc
    .route({
      method: 'GET',
      path: '/api/FolderMenu',
      tags: ['FolderMenu'],
      summary: 'Gets the folder menu items (each item might contain child items)',
    })
    .input(type({ 'filter?': type('string') }))
    .output(FolderMenuConfigurationSchema),
  postApiFolderMenu: oc
    .route({
      method: 'POST',
      path: '/api/FolderMenu',
      tags: ['FolderMenu'],
      summary: 'Creates and updates the folder menu items',
      successStatus: 204,
    })
    .input(FolderMenuConfigurationSchema),
  getApiHealth: oc
    .route({
      method: 'GET',
      path: '/api/Health',
      tags: ['Health'],
      summary:
        'A method returning HTTP 200 OK when queried.\r\n            It is used by Kubernetes probes to determine whether the app is healthy.',
    })
    .output(ObjectSchema),
  postApiMBus: oc
    .route({
      method: 'POST',
      path: '/api/MBus',
      tags: ['MBus'],
      summary:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
      description:
        'M-BUS API: Adds data of a M-BUS Meter to the smart-me Cloud.\r\n            Just send us the M-BUS Telegram (RSP_UD) and we will do the Rest.',
    })
    .input(MBusDataSchema)
    .output(ObjectSchema),
  postApiMeterFolderInformation: oc
    .route({
      method: 'POST',
      path: '/api/MeterFolderInformation',
      tags: ['MeterFolderInformation'],
      summary: 'Sets the Name of a Meter or a Folder',
      description: 'Sets the Name of a Meter or a Folder',
      successStatus: 204,
    })
    .input(MeterFolderInformationToPostSchema),
  getApiMeterFolderInformationId: oc
    .route({
      method: 'GET',
      path: '/api/MeterFolderInformation/{id}',
      tags: ['MeterFolderInformation'],
      summary: 'Beta: Gets the General Information for a Meter or a Folder',
      description: 'Beta: Gets the General Information for a Meter or a Folder',
    })
    .input(type({ id: type('string') }))
    .output(MeterFolderInformationSchema),
  getApiMeterValuesId: oc
    .route({
      method: 'GET',
      path: '/api/MeterValues/{id}',
      tags: ['MeterValues'],
      summary:
        'Gets the Values for a Meter at a given Date. \r\n            The first Value found before the given Date is returned.',
      description:
        'Gets the Values for a Meter at a given Date. The first Value found before the given Date is returned.',
    })
    .input(
      type({
        id: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(DeviceInPastSchema),
  getApiRegisterForRealtimeApi: oc
    .route({
      method: 'GET',
      path: '/api/RegisterForRealtimeApi',
      tags: ['RegisterForRealtimeApi'],
      summary: 'Gets all registrations for the Realtime API.',
      description: 'Gets all registrations for the Realtime API.',
    })
    .output(type(RegisterRealtimeApiDataSchema).array()),
  postApiRegisterForRealtimeApi: oc
    .route({
      method: 'POST',
      path: '/api/RegisterForRealtimeApi',
      tags: ['RegisterForRealtimeApi'],
      summary:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud.\r\n             More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      description:
        'Creates a new registration for the realtime API. The Realtime API sends you the data of the registred devices as soon as we have them on the cloud. More Information about the realtime API: https://www.smart-me.com/Description/api/realtimeapi.aspx',
      successStatus: 204,
    })
    .input(RegisterRealtimeApiDataSchema),
  deleteApiRegisterForRealtimeApiId: oc
    .route({
      method: 'DELETE',
      path: '/api/RegisterForRealtimeApi/{id}',
      tags: ['RegisterForRealtimeApi'],
      summary: 'Deletes a realtime API registration.',
      description: 'Deletes a realtime API registration.',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  postApiSmartMeDeviceConfiguration: oc
    .route({
      method: 'POST',
      path: '/api/SmartMeDeviceConfiguration',
      tags: ['SmartMeDeviceConfiguration'],
      summary: 'Sets the configuration of a smart-me device. The device needs to be online.',
      successStatus: 204,
    })
    .input(SmartMeDeviceConfigurationContainerSchema),
  getApiSmartMeDeviceConfigurationId: oc
    .route({
      method: 'GET',
      path: '/api/SmartMeDeviceConfiguration/{id}',
      tags: ['SmartMeDeviceConfiguration'],
      summary: 'Gets the configuration of a smart-me device.',
    })
    .input(type({ id: type('string') }))
    .output(SmartMeDeviceConfigurationContainerSchema),
  postApiSubUser: oc
    .route({
      method: 'POST',
      path: '/api/SubUser',
      tags: ['SubUser'],
      summary:
        'Creates or updates a subuser.\r\n            To create a new user set no ID (empty)',
      successStatus: 204,
    })
    .input(SubUserDataSchema),
  getApiSubUserId: oc
    .route({
      method: 'GET',
      path: '/api/SubUser/{id}',
      tags: ['SubUser'],
      summary: 'Get a sub user. The user must be assigend to the user that makes this call.',
    })
    .input(type({ id: type('string') }))
    .output(SubUserDataSchema),
  deleteApiSubUserId: oc
    .route({
      method: 'DELETE',
      path: '/api/SubUser/{id}',
      tags: ['SubUser'],
      summary: 'Delete a subuser',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getApiUser: oc
    .route({
      method: 'GET',
      path: '/api/User',
      tags: ['User'],
      summary: 'Gets the informations for the user.',
      description: 'Gets the informations for the user.',
    })
    .output(UserSchema),
  deleteApiUser: oc
    .route({
      method: 'DELETE',
      path: '/api/User',
      tags: ['User'],
      summary: 'Triggers user account deletion.',
    })
    .output(ObjectSchema),
  getApiValuesId: oc
    .route({
      method: 'GET',
      path: '/api/Values/{id}',
      tags: ['Values'],
      summary: 'Gets all (last) values of a device',
    })
    .input(type({ id: type('string') }))
    .output(ValuesDataSchema),
  getApiValuesInPastId: oc
    .route({
      method: 'GET',
      path: '/api/ValuesInPast/{id}',
      tags: ['ValuesInPast'],
      summary:
        'Gets all (last) values of a device\r\n            The first Value found before the given Date is returned.',
      description:
        'Gets the Values for a device at a given Date. The first Value found before the given Date is returned.',
    })
    .input(
      type({
        id: type('string'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ValuesDataSchema),
  getApiValuesInPastMultipleId: oc
    .route({
      method: 'GET',
      path: '/api/ValuesInPastMultiple/{id}',
      tags: ['ValuesInPastMultiple'],
      summary: 'Gets multiple values of a device. This call needs a smart-me professional licence.',
    })
    .input(
      type({
        id: type('string'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        interval: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(type(ValuesDataSchema).array()),
  getApiVirtualBillingMeterActive: oc
    .route({
      method: 'GET',
      path: '/api/VirtualBillingMeterActive',
      tags: ['VirtualBillingMeterActive'],
      summary: 'Beta: Gets all active virtual meters',
      description: 'Beta: Gets all active virtual meters.',
    })
    .output(type(DeviceSchema).array()),
  postApiVirtualBillingMeterActive: oc
    .route({
      method: 'POST',
      path: '/api/VirtualBillingMeterActive',
      tags: ['VirtualBillingMeterActive'],
      summary:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
      description:
        'Beta: Virtual Meter API: Activates a Meter and add the Consumption to a Virtual Meter assosiated with the User.',
    })
    .input(VMeterToActivateSchema)
    .output(DeviceSchema),
  postApiVirtualBillingMeterDeactivate: oc
    .route({
      method: 'POST',
      path: '/api/VirtualBillingMeterDeactivate',
      tags: ['VirtualBillingMeterDeactivate'],
      summary: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
      description: 'Beta: Virtual Meter API: Deactivates a Virtual Meter.',
    })
    .input(VMeterToDeactivateSchema)
    .output(ObjectSchema),
  getApiVirtualBillingMeters: oc
    .route({
      method: 'GET',
      path: '/api/VirtualBillingMeters',
      tags: ['VirtualBillingMeters'],
      summary: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
      description: 'Beta: Gets all Meters available to activate as a Virtual Meter.',
    })
    .output(type(DeviceSchema).array()),
  getApiVirtualMeterCalculateFormula: oc
    .route({
      method: 'GET',
      path: '/api/VirtualMeterCalculateFormula',
      tags: ['VirtualMeterCalculateFormula'],
      summary:
        'Calculates a virtual meter from a formula. \r\n            A meter is coded as ID("METERID")',
      description:
        'Calculates a virtual meter from a formula.\r\n            \r\n            A meter is coded as ID("METERID")\r\n            Ariphmetical operators:\r\n             ()  parentheses;  \r\n             +   plus (a + b); \r\n             -  minus (a - b); \r\n             *  multiplycation symbol (a * b); \r\n             /  divide symbol (a / b); \r\n            Example: (ID("63ac09cb-4e5f-4f3e-bd27-ad8c30bdfc0c") + ID("0209555e-9dc4-4e84-a166-a864488b4b12")) * 2',
    })
    .input(type({ formula: type('string') }))
    .output(DeviceSchema),
  getApiVirtualTariff: oc
    .route({
      method: 'GET',
      path: '/api/VirtualTariff',
      tags: ['VirtualTariff'],
      summary: 'Gets all Virtual Tariffs of a user',
      description: 'Gets all Virtual Tariffs of a user',
    })
    .output(type(VirtualTariffsOfFolderSchema).array()),
  getApiVirtualTariffId: oc
    .route({
      method: 'GET',
      path: '/api/VirtualTariff/{id}',
      tags: ['VirtualTariff'],
      summary: 'Gets all virtual tariffs of a folder',
      description: 'Gets all virtual tariffs of a folder',
    })
    .input(type({ id: type('string') }))
    .output(VirtualTariffsOfFolderSchema),
  getApiVirtualTariffConsumption: oc
    .route({
      method: 'GET',
      path: '/api/VirtualTariffConsumption',
      tags: ['VirtualTariffConsumption'],
      summary: 'Gets the consumption of a folder with a virtuall tariffs.',
      description: 'Gets the consumption of a folder with a virtuall tariffs.',
    })
    .input(
      type({
        folderId: type('string'),
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(VirtualTariffConsumptionDataSchema).array()),
  getApiVirtualTariffsForPropertyId: oc
    .route({
      method: 'GET',
      path: '/api/VirtualTariffsForProperty/{id}',
      tags: ['VirtualTariffsForProperty'],
      summary: 'Gets all Virtual Tariffs for a property (folder)',
      description: 'Gets all Virtual Tariffs for a property (folder)',
    })
    .input(type({ id: type('string') }))
    .output(type(VirtualTariffsOfFolderSchema).array()),
  getApiVirtualTariffsStatusForPropertyId: oc
    .route({
      method: 'GET',
      path: '/api/VirtualTariffsStatusForProperty/{id}',
      tags: ['VirtualTariffsStatusForProperty'],
      summary: 'Gets the calculation status for a virtual tariff property',
    })
    .input(type({ id: type('string') }))
    .output(type('string')),
  postApiFolderAssign: oc
    .route({
      method: 'POST',
      path: '/api/folder/assign',
      tags: ['FolderAssign'],
      summary:
        'Assign a folder (source) or meter to another folder (target). Can be used to create a folder structure.',
      successStatus: 204,
    })
    .input(type({ source: type('string'), target: type('string') })),
  getApiFolderSettingsId: oc
    .route({
      method: 'GET',
      path: '/api/folder/settings/{id}',
      tags: ['FolderSettings'],
      summary: 'Gets the settings of a folder or meter',
    })
    .input(type({ id: type('string') }))
    .output(FolderSettingsSchema),
  postApiFolderSettingsId: oc
    .route({
      method: 'POST',
      path: '/api/folder/settings/{id}',
      tags: ['FolderSettings'],
      summary: 'Add or edit a folder or a meter. To add a new folder use and empty ID',
    })
    .input(
      type({
        id: type('string'),
        'Description?': type('string').describe('The Description of the folder or meter'),
        'Enable?': type('boolean').describe(
          'Flag if the meter is enabled (folder not supported yet)',
        ),
        'FolderType?': type
          .enumerated(
            'Folder',
            'Location',
            'Factory',
            'House',
            'Office',
            'Machine',
            'VirtualMeter',
            'ElecticityFolder',
            'WaterFolder',
            'HeatFolder',
            'GasFolder',
            'TemperatureFolder',
            'Sun',
            'Light',
            'Ice',
            'Sofa',
            'Food',
            'Coffee',
            'Car',
            'ChargingStation',
            'Meter',
            'User',
            'Trash',
            'GridPhotovoltaicPowerSystem',
          )
          .describe('The Type of the folder'),
        'Name?': type('string').describe('The Name of the folder or meter'),
        'ParentFolderId?': type('string').describe('The parent folder ID of this item'),
        'SerialNumber?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The serial number (meter only)'),
        'UseableForVirtualBillingMeters?': type('boolean').describe(
          'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
        ),
        'ValueCorrection?': type('number').describe('The value correction on this meter'),
        'ValueCorrectionParentFolder?': type('number').describe(
          'The value correction on all parent folders. but not on the meter itself',
        ),
        'VisualizationName?': type('string').describe(
          'The name of the visualization of the folder',
        ),
      }),
    )
    .output(FolderMenuItemSchema),
  deleteApiFolderSettingsId: oc
    .route({
      method: 'DELETE',
      path: '/api/folder/settings/{id}',
      tags: ['FolderSettings'],
      summary: 'Deletes a folder',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  postApiFolderUserAssign: oc
    .route({
      method: 'POST',
      path: '/api/folder/user/assign',
      tags: ['UserToFolderAssign'],
      summary: 'Assign a user to a folder',
      successStatus: 204,
    })
    .input(type({ source: type('string'), target: type('string'), oldFolder: type('string') })),
  deleteApiFolderUserAssign: oc
    .route({
      method: 'DELETE',
      path: '/api/folder/user/assign',
      tags: ['UserToFolderAssign'],
      summary: 'Deletes a user to folder assignement',
      successStatus: 204,
    })
    .input(type({ source: type('string'), target: type('string') })),
  getApiOauthAuthorize: oc
    .route({ method: 'GET', path: '/api/oauth/authorize', tags: ['OAuth'] })
    .input(
      type({
        client_id: type('string'),
        redirect_uri: type('string'),
        state: type('string'),
        'scope?': type('string'),
        'client_secret?': type('string'),
      }),
    )
    .output(ObjectSchema),
  postApiOauthAuthorize: oc
    .route({ method: 'POST', path: '/api/oauth/authorize', tags: ['OAuth'] })
    .input(
      type({
        client_id: type('string'),
        redirect_uri: type('string'),
        state: type('string'),
        'scope?': type('string'),
        'client_secret?': type('string'),
      }),
    )
    .output(ObjectSchema),
  getApiPico: oc
    .route({
      method: 'GET',
      path: '/api/pico',
      tags: ['Pico'],
      summary: 'Gets all pico charging stations for this user',
    })
    .output(type(DeviceSchema).array()),
  getApiPicoChargingId: oc
    .route({
      method: 'GET',
      path: '/api/pico/charging/{id}',
      tags: ['PicoCharging'],
      summary: 'Gets the active charging data of a pico station',
    })
    .input(type({ id: type('string') }))
    .output(PicoChargingDataSchema),
  getApiPicoHistoryId: oc
    .route({
      method: 'GET',
      path: '/api/pico/history/{id}',
      tags: ['PicoChargingHistory'],
      summary: 'Gets the last charging history for a pico station',
    })
    .input(type({ id: type('string') }))
    .output(type(PicoChargingHistoryDataSchema).array()),
  getApiPicoLoadmanagementgroup: oc
    .route({
      method: 'GET',
      path: '/api/pico/loadmanagementgroup',
      tags: ['PicoLoadmanagementGroup'],
      summary:
        'GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns all available load management groups',
    })
    .output(type(PicoLoadmanagementGroupDtoSchema).array()),
  postApiPicoLoadmanagementgroupCurrentSerial: oc
    .route({
      method: 'POST',
      path: '/api/pico/loadmanagementgroup/current/{serial}',
      tags: ['PicoLoadmanagementSetDynamicCurrent'],
      summary: 'Sets the dynamic current of a load management group or a single station.',
    })
    .input(
      type({
        serial: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        current: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(ObjectSchema),
  getApiPicoLoadmanagementgroupId: oc
    .route({
      method: 'GET',
      path: '/api/pico/loadmanagementgroup/{id}',
      tags: ['PicoLoadmanagementGroup'],
      summary:
        "GET: api/pico/loadmanagementgroup\r\n            \r\n            Returns a pico load management group by it's id",
    })
    .input(type({ id: type('string') }))
    .output(PicoLoadmanagementGroupDtoSchema),
  getApiPicoSettingsId: oc
    .route({
      method: 'GET',
      path: '/api/pico/settings/{id}',
      tags: ['PicoSettings'],
      summary:
        'GET: api/pico/settings\r\n            \r\n            Returns the settings of a pico charging station.',
    })
    .input(type({ id: type('string') }))
    .output(PicoSettingsDtoSchema),
  postApiPicoTryenablecablelockId: oc
    .route({
      method: 'POST',
      path: '/api/pico/tryenablecablelock/{id}',
      tags: ['PicoEnableFixCableLock'],
      summary:
        'Try to fix lock the cable of a pico. The pico must be online and a cable (without car) needs to be connected. Otherwise this will fail.',
    })
    .input(type({ id: type('string') }))
    .output(ObjectSchema),
}
