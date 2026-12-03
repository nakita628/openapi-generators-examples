import * as z from 'zod'

export const ControllersAdvisoryItemAttributesSchema = z.object({
  advisory_type: z.int().exactOptional(),
  applicable_systems: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersAdvisoryItemAttributesSchema = z.infer<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = z.object({
  attributes: ControllersAdvisoryItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersAdvisoryItemSchema = z.infer<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = z.object({
  first: z.string().exactOptional(),
  last: z.string().exactOptional(),
  next: z.string().exactOptional(),
  previous: z.string().exactOptional(),
})

export type ControllersLinksSchema = z.infer<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = z.object({
  op: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type ControllersFilterDataSchema = z.infer<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = z.object({
  filter: z.record(z.string(), ControllersFilterDataSchema).exactOptional(),
  limit: z.int().exactOptional(),
  offset: z.int().exactOptional(),
  search: z.string().exactOptional(),
  sort: z.array(z.string()).exactOptional(),
  subtotals: z.record(z.string(), z.int()).exactOptional(),
  total_items: z.int().exactOptional(),
})

export type ControllersListMetaSchema = z.infer<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = z.object({
  data: z.array(ControllersAdvisoryItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersAdvisoriesResponseSchema = z.infer<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type ControllersAdvisoriesSystemsResponseSchema = z.infer<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = z.object({
  cves: z.array(z.string()).exactOptional(),
  description: z.string().exactOptional(),
  fixes: z.string().exactOptional(),
  modified_date: z.string().exactOptional(),
  packages: z.record(z.string(), z.string()).exactOptional(),
  public_date: z.string().exactOptional(),
  references: z.array(z.string()).exactOptional(),
  severity: z.int().exactOptional(),
  solution: z.string().exactOptional(),
  synopsis: z.string().exactOptional(),
  topic: z.string().exactOptional(),
})

export type ControllersAdvisoryDetailAttributesSchema = z.infer<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = z.object({
  attributes: ControllersAdvisoryDetailAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersAdvisoryDetailItemSchema = z.infer<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = z.object({
  data: ControllersAdvisoryDetailItemSchema.exactOptional(),
})

export type ControllersAdvisoryDetailResponseSchema = z.infer<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = z.object({
  advisory_type: z.int().exactOptional(),
  applicable_systems: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersAdvisoryInlineItemSchema = z.infer<
  typeof ControllersAdvisoryInlineItemSchema
>

export const ControllersSystemItemAttributesSchema = z.object({
  created: z.string().exactOptional(),
  culled_timestamp: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  insights_id: z.string().exactOptional(),
  last_evaluation: z.string().exactOptional(),
  last_upload: z.string().exactOptional(),
  os_major: z.string().exactOptional(),
  os_minor: z.string().exactOptional(),
  os_name: z.string().exactOptional(),
  other_count: z.int().exactOptional(),
  packages_installed: z.int().exactOptional(),
  packages_updatable: z.int().exactOptional(),
  rhba_count: z.int().exactOptional(),
  rhea_count: z.int().exactOptional(),
  rhsa_count: z.int().exactOptional(),
  rhsm: z.string().exactOptional(),
  stale: z.boolean().exactOptional(),
  stale_timestamp: z.string().exactOptional(),
  stale_warning_timestamp: z.string().exactOptional(),
  third_party: z.boolean().exactOptional(),
})

export type ControllersSystemItemAttributesSchema = z.infer<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = z.object({
  attributes: ControllersSystemItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersSystemItemSchema = z.infer<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = z.object({
  data: z.array(ControllersSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersAdvisorySystemsResponseSchema = z.infer<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = z.object({
  advisory_id: z.string().exactOptional(),
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type ControllersPackageDetailAttributesSchema = z.infer<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = z.object({
  attributes: ControllersPackageDetailAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersPackageDetailItemSchema = z.infer<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = z.object({
  data: ControllersPackageDetailItemSchema.exactOptional(),
})

export type ControllersPackageDetailResponseSchema = z.infer<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = z.object({
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  systems_installed: z.int().exactOptional(),
  systems_updatable: z.int().exactOptional(),
})

export type ControllersPackageItemSchema = z.infer<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = z.object({
  available_evra: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  installed_evra: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
})

export type ControllersPackageSystemItemSchema = z.infer<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = z.object({
  data: z.array(ControllersPackageSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackageSystemsResponseSchema = z.infer<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = z.object({ evra: z.string().exactOptional() })

export type ControllersPackageVersionItemSchema = z.infer<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = z.object({
  data: z.array(ControllersPackageVersionItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackageVersionsResponseSchema = z.infer<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = z.object({
  data: z.array(ControllersPackageItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackagesResponseSchema = z.infer<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = z.object({
  advisory_type: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersSystemAdvisoriesDBLookupSchema = z.infer<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = z.object({
  advisory_type: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersSystemAdvisoryItemAttributesSchema = z.infer<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = z.object({
  attributes: ControllersSystemAdvisoryItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersSystemAdvisoryItemSchema = z.infer<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = z.object({
  data: z
    .array(ControllersSystemAdvisoryItemSchema)
    .meta({ description: 'advisories items' })
    .exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemAdvisoriesResponseSchema = z.infer<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = z.object({
  data: ControllersSystemItemSchema.exactOptional(),
})

export type ControllersSystemDetailResponseSchema = z.infer<
  typeof ControllersSystemDetailResponseSchema
>

export const ControllersSystemInlineItemSchema = z.object({
  created: z.string().exactOptional(),
  culled_timestamp: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  insights_id: z.string().exactOptional(),
  last_evaluation: z.string().exactOptional(),
  last_upload: z.string().exactOptional(),
  os_major: z.string().exactOptional(),
  os_minor: z.string().exactOptional(),
  os_name: z.string().exactOptional(),
  other_count: z.int().exactOptional(),
  packages_installed: z.int().exactOptional(),
  packages_updatable: z.int().exactOptional(),
  rhba_count: z.int().exactOptional(),
  rhea_count: z.int().exactOptional(),
  rhsa_count: z.int().exactOptional(),
  rhsm: z.string().exactOptional(),
  stale: z.boolean().exactOptional(),
  stale_timestamp: z.string().exactOptional(),
  stale_warning_timestamp: z.string().exactOptional(),
  third_party: z.boolean().exactOptional(),
})

export type ControllersSystemInlineItemSchema = z.infer<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = z.object({
  advisory: z.string().exactOptional(),
  evra: z.string().exactOptional(),
})

export type ModelsPackageUpdateSchema = z.infer<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = z.object({
  description: z.string().exactOptional(),
  evra: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
  updates: z.array(ModelsPackageUpdateSchema).exactOptional(),
})

export type ControllersSystemPackageDataSchema = z.infer<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = z.object({
  description: z.string().exactOptional(),
  evra: z.string().exactOptional(),
  latest_evra: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
})

export type ControllersSystemPackageInlineSchema = z.infer<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = z.object({
  data: z.array(ControllersSystemPackageDataSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemPackageResponseSchema = z.infer<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = z.object({
  advisories: z.array(z.string()).exactOptional(),
  systems: z.array(z.string()).exactOptional(),
})

export type ControllersSystemsAdvisoriesRequestSchema = z.infer<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type ControllersSystemsAdvisoriesResponseSchema = z.infer<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = z.object({
  data: z.array(ControllersSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemsResponseSchema = z.infer<typeof ControllersSystemsResponseSchema>
