import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomConfigurationSchema,
  OrganizationSchema,
  ReceiverSchema,
  RedoxConfigurationSchema,
  SenderSchema,
  SettingMetadataSchema,
  StandardHL7ConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsOrganizations: t.procedure.output(z.array(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headSettingsOrganizations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsOrganizationsOrganizationName: t.procedure
    .input(z.object({ organizationName: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationName: t.procedure
    .input(
      z.object({
        organizationName: z.string(),
        countyName: z
          .string()
          .meta({ description: 'the county name (must match FIPS name)', examples: ['Pima'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'the displayable description of the organization',
            examples: ['Arizona PHD'],
          }),
        jurisdiction: z.enum(['National', 'State', 'County']),
        meta: SettingMetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'the unique id for the organization', examples: ['az-phd'] }),
        stateCode: z
          .string()
          .meta({ description: 'the two letter code for the organization', examples: ['AZ'] })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationName: t.procedure
    .input(z.object({ organizationName: z.string() }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceivers: t.procedure
    .input(z.object({ organizationName: z.string() }))
    .output(z.array(ReceiverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(z.object({ organizationName: z.string(), receiverName: z.string() }))
    .output(ReceiverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      z
        .looseObject({
          organizationName: z.string(),
          receiverName: z.string(),
          description: z
            .string()
            .meta({
              description: 'Display ready description of the receiver',
              examples: ['Arizona PHD ELR feed'],
            }),
          jurisdictionalFilters: z
            .array(
              z
                .object({
                  doesNotMatch: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Ensure that the result does not match' })
                    .exactOptional(),
                  matchFields: z
                    .enum([
                      'FACILITY_OR_PATIENT_ADDRESS',
                      'FACILITY_ADDRESS',
                      'FACILITY_NAME',
                      'ABNORMAL_VALUE',
                    ])
                    .meta({ description: 'What fields to match in the filter' })
                    .exactOptional(),
                  matchValues: z
                    .array(z.string())
                    .meta({ description: 'What is the value to match against' })
                    .exactOptional(),
                })
                .meta({ description: 'A single filter' }),
            )
            .meta({ description: 'What items to include in the report.' })
            .exactOptional(),
          meta: SettingMetadataSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The unique name for the receiver. Should include the organization name as a prefix.',
              examples: ['az-phd.elr'],
            }),
          timing: z
            .object({
              dailyAt: z
                .number()
                .meta({ description: 'The UTC hour to send a daily batch' })
                .exactOptional(),
              frequency: z
                .enum(['REAL_TIME', 'HOURLY', 'DAILY'])
                .meta({ description: 'How often send a report' }),
            })
            .meta({ description: 'When the report is sent if not immediately' }),
          topic: z
            .string()
            .meta({
              description: 'The topic of for this receiver. Must match the supported topics.',
              examples: ['covid-19'],
            }),
          translations: z
            .array(
              z.union([
                CustomConfigurationSchema,
                StandardHL7ConfigurationSchema,
                RedoxConfigurationSchema,
              ]),
            )
            .meta({
              description:
                'How the report is translated from the sender. A report can be sent in multiple ways.',
            })
            .exactOptional(),
        })
        .refine((val) =>
          ['jurisdictionalFilter', 'reportConfiguations'].every((key) => key in val),
        ),
    )
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(z.object({ organizationName: z.string(), receiverName: z.string() }))
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSenders: t.procedure
    .input(z.object({ organizationName: z.string() }))
    .output(z.array(SenderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(z.object({ organizationName: z.string(), senderName: z.string() }))
    .output(SenderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      z.object({
        organizationName: z.string(),
        senderName: z.string(),
        description: z.string().meta({ description: 'Display ready description of the sender' }),
        format: z.literal('CSV').meta({ description: 'the payload format' }),
        meta: SettingMetadataSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Unique name for the senders, includes the orgninzation name',
            examples: ['simple_report.default'],
          }),
        schema: z
          .string()
          .meta({ description: 'the schema name for this sender', examples: ['az-phd-covid-19'] }),
        topic: z
          .string()
          .meta({
            description: 'Topic of for this sender. Must match the supported topics.',
            examples: ['covid-19'],
          }),
      }),
    )
    .output(z.array(SenderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(z.object({ organizationName: z.string(), senderName: z.string() }))
    .output(SenderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
