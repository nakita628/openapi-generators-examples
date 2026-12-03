import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenRequestDTOSchema,
  AddressDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomerAccountingDTOSchema,
  CustomerContactEmailsDTOSchema,
  CustomerDTOSchema,
  CustomerPersonDTOSchema,
  CustomerResponsiblePersonsDTOSchema,
  PersonContactDTOSchema,
  PersonContactEmailsDTOSchema,
} from '../components'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure
    .input(
      z.object({
        updatedSince: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomers: t.procedure.input(CustomerDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersIds: t.procedure
    .input(
      z.object({
        updatedSince: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        nameEquals: z.string().exactOptional(),
        emailEquals: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomersPersons: t.procedure.input(CustomerPersonDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCustomersPersonsAccessToken: t.procedure.input(AccessTokenRequestDTOSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersPersonsIds: t.procedure
    .input(
      z.object({
        updatedSince: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersPersonsPersonId: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersPersonsPersonId: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        active: z.boolean().exactOptional(),
        contact: PersonContactDTOSchema.exactOptional(),
        customFields: z
          .object({
            customFields: z.array(CustomFieldDTOSchema).exactOptional(),
            empty: z.boolean().exactOptional(),
          })
          .exactOptional(),
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        firstProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
        firstQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
        gender: z.enum(['FEMALE', 'MALE']).exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        lastName: z.string().exactOptional(),
        lastProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
        lastQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
        motherTonguesIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        name: z.string().exactOptional(),
        numberOfProjects: z.int32().exactOptional(),
        numberOfQuotes: z.int32().exactOptional(),
        positionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersPersonsPersonId: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersPersonsPersonIdContact: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersPersonsPersonIdContact: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        emails: PersonContactEmailsDTOSchema.exactOptional(),
        fax: z.string().meta({ description: 'fax number' }).exactOptional(),
        phones: z
          .array(z.string().meta({ description: "phones' numbers" }))
          .meta({ description: "phones' numbers" })
          .exactOptional(),
        sms: z
          .string()
          .meta({
            description: 'mobile phone for which SMS notifications will be sent (if configured)',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersPersonsPersonIdCustomFields: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersPersonsPersonIdCustomFields: t.procedure
    .input(
      z.object({
        personId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersPriceListsPriceListId: t.procedure
    .input(
      z.object({
        priceListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        embed: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        accountOnCustomerServer: z.string().exactOptional(),
        accounting: CustomerAccountingDTOSchema.exactOptional(),
        billingAddress: AddressDTOSchema.exactOptional(),
        branchId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        categoriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
        clientFirstProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
        clientFirstQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
        clientLastProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
        clientLastQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
        clientNumberOfProjects: z.int32().exactOptional(),
        clientNumberOfQuotes: z.int32().exactOptional(),
        contact: ContactDTOSchema.exactOptional(),
        contractNumber: z.string().exactOptional(),
        correspondenceAddress: AddressDTOSchema.exactOptional(),
        customFields: z
          .object({
            customFields: z.array(CustomFieldDTOSchema).exactOptional(),
            empty: z.boolean().exactOptional(),
          })
          .exactOptional(),
        fullName: z.string().exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        idNumber: z.string().exactOptional(),
        industriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
        leadSourceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limitAccessToPeopleResponsible: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        persons: z.array(CustomerPersonDTOSchema).exactOptional(),
        responsiblePersons: CustomerResponsiblePersonsDTOSchema.exactOptional(),
        salesNotes: z.string().exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE', 'POTENTIAL']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersCustomerId: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdAddress: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdAddress: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        addressLine1: z.string().meta({ description: 'first line of address' }).exactOptional(),
        addressLine2: z.string().meta({ description: 'second line of address' }).exactOptional(),
        city: z.string().meta({ description: 'city' }).exactOptional(),
        countryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'country' })
          .exactOptional(),
        postalCode: z.string().meta({ description: 'postal code' }).exactOptional(),
        provinceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'province' })
          .exactOptional(),
        sameAsBillingAddress: z
          .boolean()
          .meta({ description: 'should billing address be used instead of this one' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCategories: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdCategories: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdContact: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdContact: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        emails: CustomerContactEmailsDTOSchema.exactOptional(),
        fax: z.string().meta({ description: 'fax number' }).exactOptional(),
        phones: z
          .array(z.string().meta({ description: "phones' numbers" }))
          .meta({ description: "phones' numbers" })
          .exactOptional(),
        sms: z
          .string()
          .meta({
            description: 'mobile phone for which SMS notifications will be sent (if configured)',
          })
          .exactOptional(),
        websites: z
          .array(z.string().meta({ description: 'websites' }))
          .meta({ description: 'websites' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCorrespondenceAddress: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdCorrespondenceAddress: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        addressLine1: z.string().meta({ description: 'first line of address' }).exactOptional(),
        addressLine2: z.string().meta({ description: 'second line of address' }).exactOptional(),
        city: z.string().meta({ description: 'city' }).exactOptional(),
        countryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'country' })
          .exactOptional(),
        postalCode: z.string().meta({ description: 'postal code' }).exactOptional(),
        provinceId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'province' })
          .exactOptional(),
        sameAsBillingAddress: z
          .boolean()
          .meta({ description: 'should billing address be used instead of this one' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCustomFields: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdCustomFields: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdCustomFieldsCustomFieldKey: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        customFieldKey: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdCustomFieldsCustomFieldKey: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        customFieldKey: z.string(),
        key: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z
          .enum([
            'TEXT',
            'DATE',
            'DATE_AND_TIME',
            'NUMBER',
            'CHECKBOX',
            'SELECTION',
            'MULTI_SELECTION',
          ])
          .exactOptional(),
        value: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersCustomerIdIndustries: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomersCustomerIdIndustries: t.procedure
    .input(
      z.object({
        customerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        empty: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
