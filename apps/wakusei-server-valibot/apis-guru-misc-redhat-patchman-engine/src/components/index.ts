import * as v from 'valibot'

export const ControllersAdvisoryItemAttributesSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    applicable_systems: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersAdvisoryItemAttributesSchema = v.InferOutput<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = v.partial(
  v.object({
    attributes: ControllersAdvisoryItemAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersAdvisoryItemSchema = v.InferOutput<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = v.partial(
  v.object({ first: v.string(), last: v.string(), next: v.string(), previous: v.string() }),
)

export type ControllersLinksSchema = v.InferOutput<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = v.partial(
  v.object({ op: v.string(), values: v.array(v.string()) }),
)

export type ControllersFilterDataSchema = v.InferOutput<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = v.partial(
  v.object({
    filter: v.record(v.string(), ControllersFilterDataSchema),
    limit: v.pipe(v.number(), v.integer()),
    offset: v.pipe(v.number(), v.integer()),
    search: v.string(),
    sort: v.array(v.string()),
    subtotals: v.record(v.string(), v.pipe(v.number(), v.integer())),
    total_items: v.pipe(v.number(), v.integer()),
  }),
)

export type ControllersListMetaSchema = v.InferOutput<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersAdvisoryItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersAdvisoriesResponseSchema = v.InferOutput<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type ControllersAdvisoriesSystemsResponseSchema = v.InferOutput<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = v.partial(
  v.object({
    cves: v.array(v.string()),
    description: v.string(),
    fixes: v.string(),
    modified_date: v.string(),
    packages: v.record(v.string(), v.string()),
    public_date: v.string(),
    references: v.array(v.string()),
    severity: v.pipe(v.number(), v.integer()),
    solution: v.string(),
    synopsis: v.string(),
    topic: v.string(),
  }),
)

export type ControllersAdvisoryDetailAttributesSchema = v.InferOutput<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = v.partial(
  v.object({
    attributes: ControllersAdvisoryDetailAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersAdvisoryDetailItemSchema = v.InferOutput<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = v.partial(
  v.object({ data: ControllersAdvisoryDetailItemSchema }),
)

export type ControllersAdvisoryDetailResponseSchema = v.InferOutput<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    applicable_systems: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    id: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersAdvisoryInlineItemSchema = v.InferOutput<
  typeof ControllersAdvisoryInlineItemSchema
>

export const ControllersSystemItemAttributesSchema = v.partial(
  v.object({
    created: v.string(),
    culled_timestamp: v.string(),
    display_name: v.string(),
    insights_id: v.string(),
    last_evaluation: v.string(),
    last_upload: v.string(),
    os_major: v.string(),
    os_minor: v.string(),
    os_name: v.string(),
    other_count: v.pipe(v.number(), v.integer()),
    packages_installed: v.pipe(v.number(), v.integer()),
    packages_updatable: v.pipe(v.number(), v.integer()),
    rhba_count: v.pipe(v.number(), v.integer()),
    rhea_count: v.pipe(v.number(), v.integer()),
    rhsa_count: v.pipe(v.number(), v.integer()),
    rhsm: v.string(),
    stale: v.boolean(),
    stale_timestamp: v.string(),
    stale_warning_timestamp: v.string(),
    third_party: v.boolean(),
  }),
)

export type ControllersSystemItemAttributesSchema = v.InferOutput<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = v.partial(
  v.object({ attributes: ControllersSystemItemAttributesSchema, id: v.string(), type: v.string() }),
)

export type ControllersSystemItemSchema = v.InferOutput<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersAdvisorySystemsResponseSchema = v.InferOutput<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = v.partial(
  v.object({
    advisory_id: v.string(),
    description: v.string(),
    name: v.string(),
    summary: v.string(),
    version: v.string(),
  }),
)

export type ControllersPackageDetailAttributesSchema = v.InferOutput<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = v.partial(
  v.object({
    attributes: ControllersPackageDetailAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersPackageDetailItemSchema = v.InferOutput<
  typeof ControllersPackageDetailItemSchema
>

export const ControllersPackageDetailResponseSchema = v.partial(
  v.object({ data: ControllersPackageDetailItemSchema }),
)

export type ControllersPackageDetailResponseSchema = v.InferOutput<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = v.partial(
  v.object({
    name: v.string(),
    summary: v.string(),
    systems_installed: v.pipe(v.number(), v.integer()),
    systems_updatable: v.pipe(v.number(), v.integer()),
  }),
)

export type ControllersPackageItemSchema = v.InferOutput<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = v.partial(
  v.object({
    available_evra: v.string(),
    display_name: v.string(),
    id: v.string(),
    installed_evra: v.string(),
    updatable: v.boolean(),
  }),
)

export type ControllersPackageSystemItemSchema = v.InferOutput<
  typeof ControllersPackageSystemItemSchema
>

export const ControllersPackageSystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackageSystemsResponseSchema = v.InferOutput<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = v.partial(v.object({ evra: v.string() }))

export type ControllersPackageVersionItemSchema = v.InferOutput<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageVersionItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackageVersionsResponseSchema = v.InferOutput<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackagesResponseSchema = v.InferOutput<
  typeof ControllersPackagesResponseSchema
>

export const ControllersSystemAdvisoriesDBLookupSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    id: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersSystemAdvisoriesDBLookupSchema = v.InferOutput<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersSystemAdvisoryItemAttributesSchema = v.InferOutput<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = v.partial(
  v.object({
    attributes: ControllersSystemAdvisoryItemAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersSystemAdvisoryItemSchema = v.InferOutput<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ControllersSystemAdvisoryItemSchema), v.description('advisories items')),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemAdvisoriesResponseSchema = v.InferOutput<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = v.partial(
  v.object({ data: ControllersSystemItemSchema }),
)

export type ControllersSystemDetailResponseSchema = v.InferOutput<
  typeof ControllersSystemDetailResponseSchema
>

export const ControllersSystemInlineItemSchema = v.partial(
  v.object({
    created: v.string(),
    culled_timestamp: v.string(),
    display_name: v.string(),
    id: v.string(),
    insights_id: v.string(),
    last_evaluation: v.string(),
    last_upload: v.string(),
    os_major: v.string(),
    os_minor: v.string(),
    os_name: v.string(),
    other_count: v.pipe(v.number(), v.integer()),
    packages_installed: v.pipe(v.number(), v.integer()),
    packages_updatable: v.pipe(v.number(), v.integer()),
    rhba_count: v.pipe(v.number(), v.integer()),
    rhea_count: v.pipe(v.number(), v.integer()),
    rhsa_count: v.pipe(v.number(), v.integer()),
    rhsm: v.string(),
    stale: v.boolean(),
    stale_timestamp: v.string(),
    stale_warning_timestamp: v.string(),
    third_party: v.boolean(),
  }),
)

export type ControllersSystemInlineItemSchema = v.InferOutput<
  typeof ControllersSystemInlineItemSchema
>

export const ModelsPackageUpdateSchema = v.partial(
  v.object({ advisory: v.string(), evra: v.string() }),
)

export type ModelsPackageUpdateSchema = v.InferOutput<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = v.partial(
  v.object({
    description: v.string(),
    evra: v.string(),
    name: v.string(),
    summary: v.string(),
    updatable: v.boolean(),
    updates: v.array(ModelsPackageUpdateSchema),
  }),
)

export type ControllersSystemPackageDataSchema = v.InferOutput<
  typeof ControllersSystemPackageDataSchema
>

export const ControllersSystemPackageInlineSchema = v.partial(
  v.object({
    description: v.string(),
    evra: v.string(),
    latest_evra: v.string(),
    name: v.string(),
    summary: v.string(),
    updatable: v.boolean(),
  }),
)

export type ControllersSystemPackageInlineSchema = v.InferOutput<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemPackageDataSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemPackageResponseSchema = v.InferOutput<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = v.partial(
  v.object({ advisories: v.array(v.string()), systems: v.array(v.string()) }),
)

export type ControllersSystemsAdvisoriesRequestSchema = v.InferOutput<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type ControllersSystemsAdvisoriesResponseSchema = v.InferOutput<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemsResponseSchema = v.InferOutput<
  typeof ControllersSystemsResponseSchema
>
