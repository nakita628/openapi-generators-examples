import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getSettingsOrganizations: t.procedure.output(v.array(OrganizationSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headSettingsOrganizations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsOrganizationsOrganizationName: t.procedure
    .input(v.object({ organizationName: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationName: t.procedure
    .input(
      v.object({
        organizationName: v.string(),
        countyName: v.optional(
          v.pipe(
            v.string(),
            v.description('the county name (must match FIPS name)'),
            v.metadata({ examples: ['Pima'] }),
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('the displayable description of the organization'),
          v.metadata({ examples: ['Arizona PHD'] }),
        ),
        jurisdiction: v.picklist(['National', 'State', 'County']),
        meta: v.optional(SettingMetadataSchema),
        name: v.pipe(
          v.string(),
          v.description('the unique id for the organization'),
          v.metadata({ examples: ['az-phd'] }),
        ),
        stateCode: v.optional(
          v.pipe(
            v.string(),
            v.description('the two letter code for the organization'),
            v.metadata({ examples: ['AZ'] }),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationName: t.procedure
    .input(v.object({ organizationName: v.string() }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceivers: t.procedure
    .input(v.object({ organizationName: v.string() }))
    .output(v.array(ReceiverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(v.object({ organizationName: v.string(), receiverName: v.string() }))
    .output(ReceiverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          organizationName: v.string(),
          receiverName: v.string(),
          description: v.pipe(
            v.string(),
            v.description('Display ready description of the receiver'),
            v.metadata({ examples: ['Arizona PHD ELR feed'] }),
          ),
          jurisdictionalFilters: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    doesNotMatch: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Ensure that the result does not match'),
                    ),
                    matchFields: v.optional(
                      v.pipe(
                        v.picklist([
                          'FACILITY_OR_PATIENT_ADDRESS',
                          'FACILITY_ADDRESS',
                          'FACILITY_NAME',
                          'ABNORMAL_VALUE',
                        ]),
                        v.description('What fields to match in the filter'),
                      ),
                    ),
                    matchValues: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('What is the value to match against'),
                      ),
                    ),
                  }),
                  v.description('A single filter'),
                ),
              ),
              v.description('What items to include in the report.'),
            ),
          ),
          meta: v.optional(SettingMetadataSchema),
          name: v.pipe(
            v.string(),
            v.description(
              'The unique name for the receiver. Should include the organization name as a prefix.',
            ),
            v.metadata({ examples: ['az-phd.elr'] }),
          ),
          timing: v.pipe(
            v.object({
              dailyAt: v.optional(
                v.pipe(v.number(), v.description('The UTC hour to send a daily batch')),
              ),
              frequency: v.pipe(
                v.picklist(['REAL_TIME', 'HOURLY', 'DAILY']),
                v.description('How often send a report'),
              ),
            }),
            v.description('When the report is sent if not immediately'),
          ),
          topic: v.pipe(
            v.string(),
            v.description('The topic of for this receiver. Must match the supported topics.'),
            v.metadata({ examples: ['covid-19'] }),
          ),
          translations: v.optional(
            v.pipe(
              v.array(
                v.union([
                  CustomConfigurationSchema,
                  StandardHL7ConfigurationSchema,
                  RedoxConfigurationSchema,
                ]),
              ),
              v.description(
                'How the report is translated from the sender. A report can be sent in multiple ways.',
              ),
            ),
          ),
        }),
        v.check((input) =>
          ['jurisdictionalFilter', 'reportConfiguations'].every((key) => key in input),
        ),
      ),
    )
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(v.object({ organizationName: v.string(), receiverName: v.string() }))
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSenders: t.procedure
    .input(v.object({ organizationName: v.string() }))
    .output(v.array(SenderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(v.object({ organizationName: v.string(), senderName: v.string() }))
    .output(SenderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      v.object({
        organizationName: v.string(),
        senderName: v.string(),
        description: v.pipe(v.string(), v.description('Display ready description of the sender')),
        format: v.pipe(v.literal('CSV'), v.description('the payload format')),
        meta: v.optional(SettingMetadataSchema),
        name: v.pipe(
          v.string(),
          v.description('Unique name for the senders, includes the orgninzation name'),
          v.metadata({ examples: ['simple_report.default'] }),
        ),
        schema: v.pipe(
          v.string(),
          v.description('the schema name for this sender'),
          v.metadata({ examples: ['az-phd-covid-19'] }),
        ),
        topic: v.pipe(
          v.string(),
          v.description('Topic of for this sender. Must match the supported topics.'),
          v.metadata({ examples: ['covid-19'] }),
        ),
      }),
    )
    .output(v.array(SenderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(v.object({ organizationName: v.string(), senderName: v.string() }))
    .output(SenderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
