import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  putApiAccessToken: t.procedure
    .input(AccessTokenToPutSchema)
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountLogin: t.procedure.output(ObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAccountLogin: t.procedure.output(ObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiActions: t.procedure.input(ActionToPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiActionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ActionInformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdditionalDeviceInformationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdditionalDeviceInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDevice: t.procedure.output(z.array(CustomDeviceToPostSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCustomDevice: t.procedure
    .input(CustomDeviceToPostSchema)
    .output(CustomDeviceToPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDeviceId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CustomDeviceToPostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeviceBySerial: t.procedure
    .input(
      z.object({
        serial: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevices: t.procedure.output(z.array(DeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDevices: t.procedure
    .input(DeviceToPostSchema)
    .output(DeviceToPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevicesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDevicesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        switchState: z.boolean(),
        switchNumber: z.int32().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevicesByEnergy: t.procedure
    .input(
      z.object({
        meterEnergyType: z.enum([
          'MeterTypeUnknown',
          'MeterTypeElectricity',
          'MeterTypeWater',
          'MeterTypeGas',
          'MeterTypeHeat',
          'MeterTypeHCA',
          'MeterTypeAllMeters',
          'MeterTypeTemperature',
          'MeterTypeMBusGateway',
          'MeterTypeRS485Gateway',
          'MeterTypeCustomDevice',
          'MeterTypeCompressedAir',
          'MeterTypeSolarLog',
          'MeterTypeVirtualMeter',
          'MeterTypeWMBusGateway',
        ]),
      }),
    )
    .output(z.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDevicesBySubType: t.procedure
    .input(
      z.object({
        meterSubType: z.enum([
          'MeterSubTypeUnknown',
          'MeterSubTypeCold',
          'MeterSubTypeHeat',
          'MeterSubTypeChargingStation',
          'MeterSubTypeElectricity',
          'MeterSubTypeWater',
          'MeterSubTypeGas',
          'MeterSubTypeElectricityHeat',
          'MeterSubTypeTemperature',
          'MeterSubTypeVirtualBattery',
        ]),
      }),
    )
    .output(z.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFastSendDeviceValuesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFolderId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FolderDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderMenu: t.procedure
    .input(z.object({ filter: z.string().exactOptional() }))
    .output(FolderMenuConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderMenu: t.procedure.input(FolderMenuConfigurationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHealth: t.procedure.output(ObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiMBus: t.procedure
    .input(MBusDataSchema)
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMeterFolderInformation: t.procedure
    .input(MeterFolderInformationToPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMeterFolderInformationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MeterFolderInformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMeterValuesId: t.procedure
    .input(z.object({ id: z.string(), date: z.iso.datetime({ offset: true }) }))
    .output(DeviceInPastSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRegisterForRealtimeApi: t.procedure
    .output(z.array(RegisterRealtimeApiDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRegisterForRealtimeApi: t.procedure.input(RegisterRealtimeApiDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiRegisterForRealtimeApiId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSmartMeDeviceConfiguration: t.procedure
    .input(SmartMeDeviceConfigurationContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSmartMeDeviceConfigurationId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SmartMeDeviceConfigurationContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSubUser: t.procedure.input(SubUserDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSubUserId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SubUserDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSubUserId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUser: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiUser: t.procedure.output(ObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiValuesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ValuesDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValuesInPastId: t.procedure
    .input(z.object({ id: z.string(), date: z.iso.datetime({ offset: true }) }))
    .output(ValuesDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValuesInPastMultipleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
        interval: z.int32(),
      }),
    )
    .output(z.array(ValuesDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualBillingMeterActive: t.procedure.output(z.array(DeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiVirtualBillingMeterActive: t.procedure
    .input(VMeterToActivateSchema)
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualBillingMeterDeactivate: t.procedure
    .input(VMeterToDeactivateSchema)
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualBillingMeters: t.procedure.output(z.array(DeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVirtualMeterCalculateFormula: t.procedure
    .input(z.object({ formula: z.string() }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualTariff: t.procedure.output(z.array(VirtualTariffsOfFolderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVirtualTariffId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VirtualTariffsOfFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualTariffConsumption: t.procedure
    .input(
      z.object({
        folderId: z.string(),
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
    )
    .output(z.array(VirtualTariffConsumptionDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualTariffsForPropertyId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(VirtualTariffsOfFolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualTariffsStatusForPropertyId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderAssign: t.procedure
    .input(z.object({ source: z.string(), target: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFolderSettingsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FolderSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFolderSettingsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        Description: z
          .string()
          .meta({ description: 'The Description of the folder or meter' })
          .exactOptional(),
        Enable: z
          .boolean()
          .meta({ description: 'Flag if the meter is enabled (folder not supported yet)' })
          .exactOptional(),
        FolderType: z
          .enum([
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
          ])
          .meta({ description: 'The Type of the folder' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The Name of the folder or meter' }).exactOptional(),
        ParentFolderId: z
          .string()
          .meta({ description: 'The parent folder ID of this item' })
          .exactOptional(),
        SerialNumber: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The serial number (meter only)' })
          .exactOptional(),
        UseableForVirtualBillingMeters: z
          .boolean()
          .meta({
            description: 'Flag if the meter is usable for virtual billing meters (e.g. washroom)',
          })
          .exactOptional(),
        ValueCorrection: z
          .number()
          .meta({ description: 'The value correction on this meter' })
          .exactOptional(),
        ValueCorrectionParentFolder: z
          .number()
          .meta({
            description: 'The value correction on all parent folders. but not on the meter itself',
          })
          .exactOptional(),
        VisualizationName: z
          .string()
          .meta({ description: 'The name of the visualization of the folder' })
          .exactOptional(),
      }),
    )
    .output(FolderMenuItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFolderSettingsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFolderUserAssign: t.procedure
    .input(z.object({ source: z.string(), target: z.string(), oldFolder: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiFolderUserAssign: t.procedure
    .input(z.object({ source: z.string(), target: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOauthAuthorize: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOauthAuthorize: t.procedure
    .input(
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string(),
        scope: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPico: t.procedure.output(z.array(DeviceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPicoChargingId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PicoChargingDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPicoHistoryId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(PicoChargingHistoryDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPicoLoadmanagementgroup: t.procedure
    .output(z.array(PicoLoadmanagementGroupDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPicoLoadmanagementgroupCurrentSerial: t.procedure
    .input(
      z.object({
        serial: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        current: z.int32(),
      }),
    )
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPicoLoadmanagementgroupId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PicoLoadmanagementGroupDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPicoSettingsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PicoSettingsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPicoTryenablecablelockId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
