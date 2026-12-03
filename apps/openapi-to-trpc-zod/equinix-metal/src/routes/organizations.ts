import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressSchema,
  CapacityListSchema,
  CreateOrganizationInterconnectionRequestSchema,
  DeviceListSchema,
  EventListSchema,
  FacilityListSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindOrganizationsPersonalParameterSchema,
  FirmwareSetListResponseSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  InvoiceListSchema,
  OperatingSystemListSchema,
  OrganizationListSchema,
  OrganizationSchema,
  PaymentMethodListSchema,
  PaymentMethodSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  TransferRequestListSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizations: t.procedure
    .input(
      z.object({
        personal: FindOrganizationsPersonalParameterSchema.exactOptional(),
        without_projects: FindOrganizationsPersonalParameterSchema.exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(OrganizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizations: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        address: AddressSchema.exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        customdata: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        enforce_2fa_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
          })
          .exactOptional(),
        logo: z
          .string()
          .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
          .exactOptional(),
        name: z.string().exactOptional(),
        twitter: z.string().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        address: AddressSchema.exactOptional(),
        billing_address: AddressSchema.exactOptional(),
        customdata: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        enforce_2fa_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Force to all members to have enabled the two factor authentication after that date, unless the value is null',
          })
          .exactOptional(),
        logo: z
          .string()
          .meta({ description: 'The logo for the organization; must be base64-encoded image data' })
          .exactOptional(),
        name: z.string().exactOptional(),
        twitter: z.string().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdCapacity: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CapacityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdCapacityMetros: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CapacityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdCustomdata: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganizationsIdDevices: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        search: z.string().exactOptional(),
        categories: z.array(FindOrganizationDevicesCategoriesParameterInnerSchema).exactOptional(),
        facility: z.string().exactOptional(),
        hostname: z.string().exactOptional(),
        reserved: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        type: z.string().exactOptional(),
        has_termination_time: z.boolean().exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(DeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdEvents: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdFacilities: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdFirmwareSets: t.procedure
    .input(
      z.object({ id: z.uuid(), page: z.int().exactOptional(), per_page: z.int().exactOptional() }),
    )
    .output(FirmwareSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdInvitations: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
        id: z.uuid(),
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdInvitations: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        invitee: z.email(),
        message: z.string().exactOptional(),
        organization_id: z.uuid().exactOptional(),
        projects_ids: z.array(z.uuid()).exactOptional(),
        roles: z.array(InvitationRolesInnerSchema).exactOptional(),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdInvoices: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(InvoiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdOperatingSystems: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(OperatingSystemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPaymentMethods: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(PaymentMethodListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdPaymentMethods: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        default: z.boolean().exactOptional(),
        name: z.string(),
        nonce: z.string(),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdPlans: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdProjects: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsIdProjects: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        customdata: z.object({}).exactOptional(),
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description:
              'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          }),
        payment_method_id: z.uuid().exactOptional(),
        type: ProjectCreateFromRootInputTypeSchema.exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsIdTransfers: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(TransferRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdConnections: t.procedure
    .input(
      z.object({
        organization_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(InterconnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdConnections: t.procedure
    .input(
      z.object({
        organization_id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        body: CreateOrganizationInterconnectionRequestSchema,
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
