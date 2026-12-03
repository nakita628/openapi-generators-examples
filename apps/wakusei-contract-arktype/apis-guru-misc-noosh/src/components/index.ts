import { type, scope } from 'arktype'

export const TeamTemplateSimpleVOSchema = type({
  'team_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'team_template_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO')

export type TeamTemplateSimpleVOSchema = typeof TeamTemplateSimpleVOSchema.infer

export const AutomaticInvitationVOSchema = type({
  'automatic_invitation_type_name?': type('string').describe(''),
  'team_template?': TeamTemplateSimpleVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO')

export type AutomaticInvitationVOSchema = typeof AutomaticInvitationVOSchema.infer

export const AutomaticInvitationsListVOSchema = type({
  'results?': type(AutomaticInvitationVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO')

export type AutomaticInvitationsListVOSchema = typeof AutomaticInvitationsListVOSchema.infer

export const BigDecimalSchema = type('unknown').describe('Java type: java.math.BigDecimal')

export type BigDecimalSchema = typeof BigDecimalSchema.infer

export const BreakoutVOSchema = type({
  'breakout_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'breakout_name?': type('string').describe(''),
  'breakout_pre_markup?': BigDecimalSchema,
  'breakout_price?': BigDecimalSchema,
  'transactional_breakout_pre_markup?': BigDecimalSchema,
  'transactional_breakout_price?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.BreakoutVO')

export type BreakoutVOSchema = typeof BreakoutVOSchema.infer

export const PropertyPaAndAttVOSchema = type({
  'date_value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'number_value?': BigDecimalSchema,
  'param_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'param_name?': type('string').describe(''),
  'property_attribute_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'string_value?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO')

export type PropertyPaAndAttVOSchema = typeof PropertyPaAndAttVOSchema.infer

export const ClientWorkgroupDetailVOSchema = type({
  'client_ac_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_name?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'margin_percent?': BigDecimalSchema,
  'markup?': BigDecimalSchema,
  'markup_percent?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO')

export type ClientWorkgroupDetailVOSchema = typeof ClientWorkgroupDetailVOSchema.infer

export const ClientWorkgroupExpandVOSchema = type({
  'result?': ClientWorkgroupDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO')

export type ClientWorkgroupExpandVOSchema = typeof ClientWorkgroupExpandVOSchema.infer

export const ClientWorkgroupSimpleVOSchema = type({
  'client_ac_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO')

export type ClientWorkgroupSimpleVOSchema = typeof ClientWorkgroupSimpleVOSchema.infer

export const ClientWorkgroupListVOSchema = type({
  'results?': type(ClientWorkgroupSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO')

export type ClientWorkgroupListVOSchema = typeof ClientWorkgroupListVOSchema.infer

export const ContactUserVOSchema = type({
  role_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  user_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO')

export type ContactUserVOSchema = typeof ContactUserVOSchema.infer

export const ContactsSimpleVOSchema = type({
  'address?': type('string').describe(''),
  'company_name?': type('string').describe(''),
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'primary_phone?': type('string').describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ContactsSimpleVO')

export type ContactsSimpleVOSchema = typeof ContactsSimpleVOSchema.infer

export const ContactsListVOSchema = type({
  'results?': type(ContactsSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ContactsListVO')

export type ContactsListVOSchema = typeof ContactsListVOSchema.infer

export const CountryVOSchema = type({
  'constant_token?': type('string').describe(''),
  'country?': type('string').describe(''),
  'country_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.CountryVO')

export type CountryVOSchema = typeof CountryVOSchema.infer

export const CountryListVOSchema = type({
  'result?': type(CountryVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.CountryListVO')

export type CountryListVOSchema = typeof CountryListVOSchema.infer

export const CustomFieldPersistVOSchema = type({
  'date_value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'number_value?': BigDecimalSchema,
  'param_name?': type('string').describe(''),
  'string_value?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO')

export type CustomFieldPersistVOSchema = typeof CustomFieldPersistVOSchema.infer

export const DeactivationReasonVOSchema = type({
  'deactivation_reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'deactivation_reason_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.DeactivationReasonVO')

export type DeactivationReasonVOSchema = typeof DeactivationReasonVOSchema.infer

export const DeactivationReasonListVOSchema = type({
  'results?': type(DeactivationReasonVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO')

export type DeactivationReasonListVOSchema = typeof DeactivationReasonListVOSchema.infer

export const ErgoSpecSimpleVOSchema = type({
  'is_active?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'is_template?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'quantity_1?': type('number').describe(''),
  'quantity_2?': type('number').describe(''),
  'quantity_3?': type('number').describe(''),
  'quantity_4?': type('number').describe(''),
  'quantity_5?': type('number').describe(''),
  'reference_number?': type('string').describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO')

export type ErgoSpecSimpleVOSchema = typeof ErgoSpecSimpleVOSchema.infer

export const ProjectBaseVOSchema = type({
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectBaseVO')

export type ProjectBaseVOSchema = typeof ProjectBaseVOSchema.infer

export const RfeBaseVOSchema = type({
  'rfe_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'rfe_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfe_title?': type('string').describe(''),
  'status?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeBaseVO')

export type RfeBaseVOSchema = typeof RfeBaseVOSchema.infer

export const WorkgroupBaseVOSchema = type({
  'workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO')

export type WorkgroupBaseVOSchema = typeof WorkgroupBaseVOSchema.infer

export const EstimateBaseVOSchema = type({
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'currency?': type('string').describe(''),
  'estimate_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'estimate_title?': type('string').describe(''),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'project?': ProjectBaseVOSchema,
  'rfe?': RfeBaseVOSchema,
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'transactional_currency?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateBaseVO')

export type EstimateBaseVOSchema = typeof EstimateBaseVOSchema.infer

export const ItemOptionVOSchema = type({
  'item_option_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ItemOptionVO')

export type ItemOptionVOSchema = typeof ItemOptionVOSchema.infer

export const EstimateItemPriceVOSchema = type({
  'add_price?': BigDecimalSchema,
  'breakouts?': type(BreakoutVOSchema).array().describe(''),
  'em_estimate_item_price_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_option?': ItemOptionVOSchema,
  'price?': BigDecimalSchema,
  'shipping?': BigDecimalSchema,
  'tax?': BigDecimalSchema,
  'total_price?': BigDecimalSchema,
  'transactional_add_price?': BigDecimalSchema,
  'transactional_price?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'transactional_total_price?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO')

export type EstimateItemPriceVOSchema = typeof EstimateItemPriceVOSchema.infer

export const EstimateItemDetailsVOSchema = type({
  'comments?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'estimate_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'option_prices?': type(EstimateItemPriceVOSchema).array().describe(''),
  'pc_job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
  'spec_reference?': type('string').describe(''),
  'spec_reference_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO')

export type EstimateItemDetailsVOSchema = typeof EstimateItemDetailsVOSchema.infer

export const EstimateDetailsVOSchema = type({
  'comments?': type('string').describe(''),
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'description?': type('string').describe(''),
  'estimate_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'estimate_title?': type('string').describe(''),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'items?': type(EstimateItemDetailsVOSchema).array().describe(''),
  'project?': ProjectBaseVOSchema,
  'reference_number?': type('string').describe(''),
  'rfe?': RfeBaseVOSchema,
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'submitted_by?': type('string').describe(''),
  'submitted_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'transactional_currency?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateDetailsVO')

export type EstimateDetailsVOSchema = typeof EstimateDetailsVOSchema.infer

export const EstimateExpandVOSchema = type({
  'result?': EstimateDetailsVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateExpandVO')

export type EstimateExpandVOSchema = typeof EstimateExpandVOSchema.infer

export const PaperItemPOSchema = type({
  'min_uom_qty?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'paper_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'price_1?': BigDecimalSchema,
  'price_2?': BigDecimalSchema,
  'price_3?': BigDecimalSchema,
  'price_4?': BigDecimalSchema,
  'price_5?': BigDecimalSchema,
  'price_per_tonne?': BigDecimalSchema,
  'qty_uom?': type('string').describe(''),
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'size?': type('string').describe(''),
  'sku?': type('string').describe(''),
  'unit_price_1?': BigDecimalSchema,
  'unit_price_2?': BigDecimalSchema,
  'unit_price_3?': BigDecimalSchema,
  'unit_price_4?': BigDecimalSchema,
  'unit_price_5?': BigDecimalSchema,
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO')

export type PaperItemPOSchema = typeof PaperItemPOSchema.infer

export const EstimateItemPOSchema = type({
  'paper_items?': type(PaperItemPOSchema).array().describe(''),
  'quantity_1_price?': BigDecimalSchema,
  'quantity_1_shipping?': BigDecimalSchema,
  'quantity_1_tax?': BigDecimalSchema,
  'quantity_2_price?': BigDecimalSchema,
  'quantity_2_shipping?': BigDecimalSchema,
  'quantity_2_tax?': BigDecimalSchema,
  'quantity_3_price?': BigDecimalSchema,
  'quantity_3_shipping?': BigDecimalSchema,
  'quantity_3_tax?': BigDecimalSchema,
  'quantity_4_price?': BigDecimalSchema,
  'quantity_4_shipping?': BigDecimalSchema,
  'quantity_4_tax?': BigDecimalSchema,
  'quantity_5_price?': BigDecimalSchema,
  'quantity_5_shipping?': BigDecimalSchema,
  'quantity_5_tax?': BigDecimalSchema,
  'rfe_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO')

export type EstimateItemPOSchema = typeof EstimateItemPOSchema.infer

export const EstimateListExpandVOSchema = type({
  'result?': type(EstimateBaseVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateListExpandVO')

export type EstimateListExpandVOSchema = typeof EstimateListExpandVOSchema.infer

export const EstimatePOSchema = type({
  'comments?': type('string').describe(''),
  'description?': type('string').describe(''),
  'estimate_items?': type(EstimateItemPOSchema).array().describe(''),
  'estimate_title?': type('string').describe(''),
  'expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'owner_reference?': type('string').describe(''),
  'rfe_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO')

export type EstimatePOSchema = typeof EstimatePOSchema.infer

export const EstimateSimpleVOSchema = type({
  'estimate_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'estimate_title?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.EstimateSimpleVO')

export type EstimateSimpleVOSchema = typeof EstimateSimpleVOSchema.infer

export const TagVOSchema = type({
  'isSpec?': type('boolean').describe(''),
  'tagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'tagName?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.collaboration.vo.TagVO')

export type TagVOSchema = typeof TagVOSchema.infer

export const FileVOSchema = type({
  'description?': type('string').describe(''),
  'download_link?': type('string').describe(''),
  'file_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'file_name?': type('string').describe(''),
  'file_size?': BigDecimalSchema,
  'file_type?': type('string').describe(''),
  'is_remote?': type('boolean').describe(''),
  'modified_date?': type('string').describe(''),
  'tagList?': type(TagVOSchema).array().describe(''),
  'upload_date?': type('string').describe(''),
  'uploaded_by?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.file.FileVO')

export type FileVOSchema = typeof FileVOSchema.infer

export const FileListResponseVOSchema = type({
  'result?': type(FileVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.file.FileListResponseVO')

export type FileListResponseVOSchema = typeof FileListResponseVOSchema.infer

export const FileResponseVOSchema = type({
  'result?': FileVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.file.FileResponseVO')

export type FileResponseVOSchema = typeof FileResponseVOSchema.infer

export const TagRepoVOSchema = type({
  'isSpec?': type('boolean').describe(''),
  'tagId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'tagName?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.collaboration.vo.TagRepoVO')

export type TagRepoVOSchema = typeof TagRepoVOSchema.infer

export const FileTagResponseVOSchema = type({
  'result?': type(TagRepoVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO')

export type FileTagResponseVOSchema = typeof FileTagResponseVOSchema.infer

export const HTTPStatusSchema = type('unknown').describe(
  'Java type: com.noosh.domain.constant.HTTPStatus',
)

export type HTTPStatusSchema = typeof HTTPStatusSchema.infer

export const HTTPStatusVOSchema = type({
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.core.vo.HTTPStatusVO')

export type HTTPStatusVOSchema = typeof HTTPStatusVOSchema.infer

export const InvoiceItemSimpleVOSchema = type({
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'invoice_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_cost?': BigDecimalSchema,
  'item_quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_shipping?': BigDecimalSchema,
  'item_sub_total?': BigDecimalSchema,
  'item_tax?': BigDecimalSchema,
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
  'transactional_item_cost?': BigDecimalSchema,
  'transactional_item_shipping?': BigDecimalSchema,
  'transactional_item_sub_total?': BigDecimalSchema,
  'transactional_item_tax?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO')

export type InvoiceItemSimpleVOSchema = typeof InvoiceItemSimpleVOSchema.infer

export const InvoiceSimpleVOSchema = type({
  'comments?': type('string').describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'invoice_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'invoice_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'invoice_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'invoice_number?': type('string').describe(''),
  'invoice_to?': type('string').describe(''),
  'is_final?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'is_nonBillable?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'items?': type(InvoiceItemSimpleVOSchema).array().describe(''),
  'order_reference?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'payment_method?': type('string').describe(''),
  'prepared_by?': type('string').describe(''),
  'project_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'reference_number?': type('string').describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'sub_total?': BigDecimalSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_sub_total?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO')

export type InvoiceSimpleVOSchema = typeof InvoiceSimpleVOSchema.infer

export const InvoiceDetailListExpandVOSchema = type({
  'result?': type(InvoiceSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO')

export type InvoiceDetailListExpandVOSchema = typeof InvoiceDetailListExpandVOSchema.infer

export const InvoiceItemDetailVOSchema = type({
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'invoice_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_cost?': BigDecimalSchema,
  'item_quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_shipping?': BigDecimalSchema,
  'item_sub_total?': BigDecimalSchema,
  'item_tax?': BigDecimalSchema,
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
  'transactional_item_cost?': BigDecimalSchema,
  'transactional_item_shipping?': BigDecimalSchema,
  'transactional_item_sub_total?': BigDecimalSchema,
  'transactional_item_tax?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO')

export type InvoiceItemDetailVOSchema = typeof InvoiceItemDetailVOSchema.infer

export const InvoiceDetailVOSchema = type({
  'comments?': type('string').describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'invoice_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'invoice_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'invoice_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'invoice_number?': type('string').describe(''),
  'invoice_to?': type('string').describe(''),
  'is_final?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'is_nonBillable?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'items?': type(InvoiceItemDetailVOSchema).array().describe(''),
  'order_reference?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'payment_method?': type('string').describe(''),
  'prepared_by?': type('string').describe(''),
  'project_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'reference_number?': type('string').describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'sub_total?': BigDecimalSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_sub_total?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceDetailVO')

export type InvoiceDetailVOSchema = typeof InvoiceDetailVOSchema.infer

export const InvoiceExpandVOSchema = type({
  'result?': InvoiceDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.InvoiceExpandVO')

export type InvoiceExpandVOSchema = typeof InvoiceExpandVOSchema.infer

export const MapSchema = type('unknown').describe('Java type: java.util.Map')

export type MapSchema = typeof MapSchema.infer

export const MultiExchangeRateListVOSchema = type({
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO')

export type MultiExchangeRateListVOSchema = typeof MultiExchangeRateListVOSchema.infer

export const MultiExchangeRatePersisitVOSchema = type({
  'activate_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'buClientWorkgroupId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'rate?': BigDecimalSchema,
  'target?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO')

export type MultiExchangeRatePersisitVOSchema = typeof MultiExchangeRatePersisitVOSchema.infer

export const MultiExchangeRatePersistListVOSchema = type({
  'exchange_rates?': type(MultiExchangeRatePersisitVOSchema).array().describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO')

export type MultiExchangeRatePersistListVOSchema = typeof MultiExchangeRatePersistListVOSchema.infer

export const ObjectSchema = type('unknown').describe('Java type: java.lang.Object')

export type ObjectSchema = typeof ObjectSchema.infer

export const ObjectStateSimpleVOSchema = type({
  'object_state_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'object_state_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO')

export type ObjectStateSimpleVOSchema = typeof ObjectStateSimpleVOSchema.infer

export const ObjectStateListVOSchema = type({
  'results?': type(ObjectStateSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ObjectStateListVO')

export type ObjectStateListVOSchema = typeof ObjectStateListVOSchema.infer

export const UserVOSchema = type({
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UserVO')

export type UserVOSchema = typeof UserVOSchema.infer

export const OrderDetailBaseVOSchema = type({
  'accepted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'annulled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'approved_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'awarded_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'budget_type?': type('string').describe(''),
  'buyer?': UserVOSchema,
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'classification?': type('string').describe(''),
  'closed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'item_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'last_activity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'misc_cost?': type('number').describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'order_total?': BigDecimalSchema,
  'overs_percent?': type('number').describe(''),
  'parent_order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier?': UserVOSchema,
  'supplier_reference?': type('string').describe(''),
  'supplier_selection_reason?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_order_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'unders_percent?': type('number').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO')

export type OrderDetailBaseVOSchema = typeof OrderDetailBaseVOSchema.infer

export const SpecBaseVOSchema = type({
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'reference_number?': type('string').describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecBaseVO')

export type SpecBaseVOSchema = typeof SpecBaseVOSchema.infer

export const OrderItemSimpleVOSchema = type({
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_price?': type('number').describe(''),
  'quantity?': type('number').describe(''),
  'shipping?': BigDecimalSchema,
  'spec?': SpecBaseVOSchema,
  'tax?': BigDecimalSchema,
  'transactional_item_price?': type('number').describe(''),
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'transactional_unit_price?': BigDecimalSchema,
  'unit_description?': type('string').describe(''),
  'unit_price?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO')

export type OrderItemSimpleVOSchema = typeof OrderItemSimpleVOSchema.infer

export const OrderDetailVOSchema = type({
  'accepted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'annulled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'approved_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'awarded_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'budget_type?': type('string').describe(''),
  'buyer?': UserVOSchema,
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'classification?': type('string').describe(''),
  'closed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'closing_change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'grand_total_with_changes?': BigDecimalSchema,
  'item_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'last_activity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'misc_cost?': type('number').describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_items?': type(OrderItemSimpleVOSchema).array().describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'order_total?': BigDecimalSchema,
  'overs_percent?': type('number').describe(''),
  'parent_order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier?': UserVOSchema,
  'supplier_reference?': type('string').describe(''),
  'supplier_selection_reason?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_grand_total_with_changes?': BigDecimalSchema,
  'transactional_order_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'unders_percent?': type('number').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderDetailVO')

export type OrderDetailVOSchema = typeof OrderDetailVOSchema.infer

export const OrderDetailWithIndicatorVOSchema = type({
  'accepted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'annulled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'approved_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'awarded_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'budget_type?': type('string').describe(''),
  'buyer?': UserVOSchema,
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'classification?': type('string').describe(''),
  'closed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'closing_change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'grand_total_with_changes?': BigDecimalSchema,
  'is_sell_order?': type('boolean').describe(''),
  'item_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'last_activity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'misc_cost?': type('number').describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_items?': type(OrderItemSimpleVOSchema).array().describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'order_total?': BigDecimalSchema,
  'overs_percent?': type('number').describe(''),
  'parent_order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier?': UserVOSchema,
  'supplier_reference?': type('string').describe(''),
  'supplier_selection_reason?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_grand_total_with_changes?': BigDecimalSchema,
  'transactional_order_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'unders_percent?': type('number').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO')

export type OrderDetailWithIndicatorVOSchema = typeof OrderDetailWithIndicatorVOSchema.infer

export const OrderDetailWorkgroupLevelVOSchema = type({
  'accepted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'annulled_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'approved_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'awarded_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'budget_type?': type('string').describe(''),
  'buyer?': UserVOSchema,
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'classification?': type('string').describe(''),
  'closed_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'closing_change_orders?': type(OrderDetailBaseVOSchema).array().describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'grand_total?': BigDecimalSchema,
  'grand_total_with_changes?': BigDecimalSchema,
  'item_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'last_activity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'misc_cost?': type('number').describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_items?': type(OrderItemSimpleVOSchema).array().describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'order_total?': BigDecimalSchema,
  'overs_percent?': type('number').describe(''),
  'parent_order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'project?': ProjectBaseVOSchema,
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier?': UserVOSchema,
  'supplier_reference?': type('string').describe(''),
  'supplier_selection_reason?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_grand_total_with_changes?': BigDecimalSchema,
  'transactional_order_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'unders_percent?': type('number').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO')

export type OrderDetailWorkgroupLevelVOSchema = typeof OrderDetailWorkgroupLevelVOSchema.infer

export const OrderExpandWorkgroupLevelVOSchema = type({
  'result?': OrderDetailWorkgroupLevelVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO')

export type OrderExpandWorkgroupLevelVOSchema = typeof OrderExpandWorkgroupLevelVOSchema.infer

export const OrderItemPersistVOSchema = type({
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'ex_tax_value_calculated?': BigDecimalSchema,
  'notes?': type('string').describe(''),
  'per?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'price?': BigDecimalSchema,
  'quantity?': BigDecimalSchema,
  'shipping?': BigDecimalSchema,
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_reference_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'tax?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO')

export type OrderItemPersistVOSchema = typeof OrderItemPersistVOSchema.infer

export const OrderSimpleBaseVOSchema = type({
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier_reference?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO')

export type OrderSimpleBaseVOSchema = typeof OrderSimpleBaseVOSchema.infer

export const OrderSimpleVOSchema = type({
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'change_orders?': type(OrderSimpleBaseVOSchema).array().describe(''),
  'closing_change_orders?': type(OrderSimpleBaseVOSchema).array().describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'grand_total_with_changes?': BigDecimalSchema,
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier_reference?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_grand_total_with_changes?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.OrderSimpleVO')

export type OrderSimpleVOSchema = typeof OrderSimpleVOSchema.infer

export const OrderListVOSchema = type({
  'results?': type(OrderSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderListVO')

export type OrderListVOSchema = typeof OrderListVOSchema.infer

export const OrderPOSchema = type({
  'buyer_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'invoice_or_billing_recipient?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'order_items?': type(OrderItemPersistVOSchema).array().describe(''),
  'other_selection_reason?': type('string').describe(''),
  'payment_method_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference_no?': type('string').describe(''),
  'sellOrder?': type('boolean').describe(''),
  'shipping?': BigDecimalSchema,
  'supplier_reference?': type('string').describe(''),
  'supplier_selection_reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'supplier_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'tax?': type('string').describe(''),
  'title?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.OrderPO')

export type OrderPOSchema = typeof OrderPOSchema.infer

export const OrderUpdPersistVOSchema = type({
  'action?': type('string').describe('accept or reject'),
  'budget_type_field_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'order_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'other_selection_reason?': type('string').describe(''),
  'overs_percent?': BigDecimalSchema,
  'payment_method_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'payment_reference_no?': type('string').describe(''),
  'reject_reason?': type('string').describe(''),
  'supplier_selection_reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'unders_percent?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO')

export type OrderUpdPersistVOSchema = typeof OrderUpdPersistVOSchema.infer

export const OrderVOSchema = type({
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderVO')

export type OrderVOSchema = typeof OrderVOSchema.infer

export const OrderWorkgroupLevelSimpleVOSchema = type({
  'buyer_workgroup?': WorkgroupBaseVOSchema,
  'change_orders?': type(OrderSimpleBaseVOSchema).array().describe(''),
  'closing_change_orders?': type(OrderSimpleBaseVOSchema).array().describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'grand_total_with_changes?': BigDecimalSchema,
  'last_changed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'last_status_change?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'order_number?': type('string').describe(''),
  'order_title?': type('string').describe(''),
  'payment_reference?': type('string').describe(''),
  'print_order_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
  'project?': ProjectBaseVOSchema,
  'status?': type('string').describe(''),
  'status_comments?': type('string').describe(''),
  'supplier_reference?': type('string').describe(''),
  'supplier_workgroup?': WorkgroupBaseVOSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_grand_total_with_changes?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO')

export type OrderWorkgroupLevelSimpleVOSchema = typeof OrderWorkgroupLevelSimpleVOSchema.infer

export const OrderWorkgroupLevelListVOSchema = type({
  'results?': type(OrderWorkgroupLevelSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO')

export type OrderWorkgroupLevelListVOSchema = typeof OrderWorkgroupLevelListVOSchema.infer

export const PersonVOSchema = type({
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.PersonVO')

export type PersonVOSchema = typeof PersonVOSchema.infer

export const ProductTypeVOSchema = type({
  'label?': type('string').describe(''),
  'product_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProductTypeVO')

export type ProductTypeVOSchema = typeof ProductTypeVOSchema.infer

export const ProfileImageVOSchema = type({
  'profileImgUrl?': type('string').describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProfileImageVO')

export type ProfileImageVOSchema = typeof ProfileImageVOSchema.infer

export const ProjectCategorySimpleVOSchema = type({
  'project_category_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_category_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO')

export type ProjectCategorySimpleVOSchema = typeof ProjectCategorySimpleVOSchema.infer

export const ProjectCategoryListVOSchema = type({
  'results?': type(ProjectCategorySimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO')

export type ProjectCategoryListVOSchema = typeof ProjectCategoryListVOSchema.infer

export const ProjectParentVOSchema = type({
  'client_account?': type('string').describe(''),
  'client_user?': type('string').describe(''),
  'client_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'created_by?': PersonVOSchema,
  'project_create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'project_description?': type('string').describe(''),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectParentVO')

export type ProjectParentVOSchema = typeof ProjectParentVOSchema.infer

export const ProjectDetailVOSchema = type({
  'category?': type('string').describe(''),
  'client_account?': type('string').describe(''),
  'client_user?': type('string').describe(''),
  'client_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'deactivation_reason?': type('string').describe(''),
  'is_active?': type('boolean').describe(''),
  'is_hot?': type('boolean').describe(''),
  'last_spec_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'mod_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'owner_workgroup?': type('string').describe(''),
  'parent_project?': ProjectParentVOSchema,
  'project_create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'project_description?': type('string').describe(''),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
  'project_status?': type('string').describe(''),
  'team_owners?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectDetailVO')

export type ProjectDetailVOSchema = typeof ProjectDetailVOSchema.infer

export const ProjectExpandVOSchema = type({
  'result?': ProjectDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectExpandVO')

export type ProjectExpandVOSchema = typeof ProjectExpandVOSchema.infer

export const UserFieldsSimpleVOSchema = type({
  'is_required?': type('boolean').describe(''),
  'label?': type('string').describe(''),
  'ordinal_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'param_name?': type('string').describe(''),
  'type?': type('string').describe(''),
  'user_field_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO')

export type UserFieldsSimpleVOSchema = typeof UserFieldsSimpleVOSchema.infer

export const ProjectHomeUserFieldsListVOSchema = type({
  'results?': type(UserFieldsSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO')

export type ProjectHomeUserFieldsListVOSchema = typeof ProjectHomeUserFieldsListVOSchema.infer

export const ProjectIdListVOSchema = type({
  'childProjectIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO')

export type ProjectIdListVOSchema = typeof ProjectIdListVOSchema.infer

export const ProjectSimpleVOSchema = type({
  'client_account?': type('string').describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'is_active?': type('boolean').describe(''),
  'is_hot?': type('boolean').describe(''),
  'last_spec_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
  'project_status?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectSimpleVO')

export type ProjectSimpleVOSchema = typeof ProjectSimpleVOSchema.infer

export const ProjectListVOSchema = type({
  'results?': type(ProjectSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectListVO')

export type ProjectListVOSchema = typeof ProjectListVOSchema.infer

export const ProjectPatchPOSchema = type({
  'client_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'deactivation_reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'is_active?': type('boolean').describe(''),
  'is_hot?': type('boolean').describe(''),
  'project_category_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_description?': type('string').describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
  'project_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO')

export type ProjectPatchPOSchema = typeof ProjectPatchPOSchema.infer

export const ProjectPersistVOSchema = type({
  'client_account?': type('string').describe(''),
  'client_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'deactivation_reason_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'is_active?': type('boolean').describe(''),
  'is_hot?': type('boolean').describe(''),
  'is_paper_direct?': type('boolean').describe(''),
  'project_category_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_description?': type('string').describe(''),
  'project_name?': type('string').describe(''),
  'project_number?': type('string').describe(''),
  'project_owner_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  project_status_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO')

export type ProjectPersistVOSchema = typeof ProjectPersistVOSchema.infer

export const ProjectStatusSimpleVOSchema = type({
  'project_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_status_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO')

export type ProjectStatusSimpleVOSchema = typeof ProjectStatusSimpleVOSchema.infer

export const ProjectStatusListVOSchema = type({
  'results?': type(ProjectStatusSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectStatusListVO')

export type ProjectStatusListVOSchema = typeof ProjectStatusListVOSchema.infer

export const ProjectTimeCardVOSchema = type({
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'project_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO')

export type ProjectTimeCardVOSchema = typeof ProjectTimeCardVOSchema.infer

export const ProjectVOSchema = type({
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ProjectVO')

export type ProjectVOSchema = typeof ProjectVOSchema.infer

export const PropertyParamSimpleVOSchema = type({
  'data_type?': type('string').describe(''),
  'param_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO')

export type PropertyParamSimpleVOSchema = typeof PropertyParamSimpleVOSchema.infer

export const PropertyParamListVOSchema = type({
  'result?': type(PropertyParamSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.PropertyParamListVO')

export type PropertyParamListVOSchema = typeof PropertyParamListVOSchema.infer

export const PropertyPersistVOSchema = type({
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'paper_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.PropertyPersistVO')

export type PropertyPersistVOSchema = typeof PropertyPersistVOSchema.infer

export const QuoteBaseVOSchema = type({
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quote_title?': type('string').describe(''),
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuoteBaseVO')

export type QuoteBaseVOSchema = typeof QuoteBaseVOSchema.infer

export const QuotePriceSourceVOSchema = type('unknown').describe(
  'Java type: com.noosh.nooshapi.vo.QuotePriceSourceVO',
)

export type QuotePriceSourceVOSchema = typeof QuotePriceSourceVOSchema.infer

export const QuotePriceDetailVOSchema = type({
  'breakouts?': type(BreakoutVOSchema).array().describe(''),
  'cost?': BigDecimalSchema,
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'fixed?': BigDecimalSchema,
  'is_chosen?': type('boolean').describe(''),
  'is_included?': type('boolean').describe(''),
  'is_quoted?': type('boolean').describe(''),
  'parent_price_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'price_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity?': BigDecimalSchema,
  'sell_price?': BigDecimalSchema,
  'shipping?': BigDecimalSchema,
  'source?': QuotePriceSourceVOSchema,
  'supplier?': type('string').describe(''),
  'tax?': BigDecimalSchema,
  'total?': BigDecimalSchema,
  'transactional_cost?': BigDecimalSchema,
  'transactional_fixed?': BigDecimalSchema,
  'transactional_sell_price?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'transactional_total?': BigDecimalSchema,
  'transactional_variable?': BigDecimalSchema,
  'variable?': BigDecimalSchema,
  'variable_percent?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO')

export type QuotePriceDetailVOSchema = typeof QuotePriceDetailVOSchema.infer

export const QuoteItemDetailVOSchema = type({
  'chosen_quantity?': BigDecimalSchema,
  'comments?': type('string').describe(''),
  'completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'item_prices?': type(QuotePriceDetailVOSchema).array().describe(''),
  'item_shipping_total?': BigDecimalSchema,
  'item_tax_total?': BigDecimalSchema,
  'item_total?': BigDecimalSchema,
  'reason_for_quote_selection?': type('string').describe(''),
  'show_cost_prices_and_markup?': type('boolean').describe(''),
  'spec?': SpecBaseVOSchema,
  'transactional_item_shipping_total?': BigDecimalSchema,
  'transactional_item_tax_total?': BigDecimalSchema,
  'transactional_item_total?': BigDecimalSchema,
  'vat_code?': type('string').describe(''),
  'vat_rate?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO')

export type QuoteItemDetailVOSchema = typeof QuoteItemDetailVOSchema.infer

export const QuoteDetailVOSchema = type({
  'client?': type('string').describe(''),
  'client_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'creator_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'currency?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'description?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'is_show_supplier_information?': type('boolean').describe(''),
  'last_update_by_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'proposed_order_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'quote_expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quote_items?': type(QuoteItemDetailVOSchema).array().describe(''),
  'quote_items_total?': BigDecimalSchema,
  'quote_title?': type('string').describe(''),
  'shipping?': BigDecimalSchema,
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'tax?': BigDecimalSchema,
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
  'transactional_quote_items_total?': BigDecimalSchema,
  'transactional_shipping?': BigDecimalSchema,
  'transactional_tax?': BigDecimalSchema,
  'vat_code?': type('string').describe(''),
  'vat_rate?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuoteDetailVO')

export type QuoteDetailVOSchema = typeof QuoteDetailVOSchema.infer

export const QuoteExpandVOSchema = type({
  'result?': QuoteDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.QuoteExpandVO')

export type QuoteExpandVOSchema = typeof QuoteExpandVOSchema.infer

export const RfqBaseVOSchema = type({
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'rfq_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfq_title?': type('string').describe(''),
  'status?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqBaseVO')

export type RfqBaseVOSchema = typeof RfqBaseVOSchema.infer

export const QuoteSimpleVOSchema = type({
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quote_title?': type('string').describe(''),
  'rfq?': RfqBaseVOSchema,
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuoteSimpleVO')

export type QuoteSimpleVOSchema = typeof QuoteSimpleVOSchema.infer

export const QuoteListVOSchema = type({
  'result?': type(QuoteSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.QuoteListVO')

export type QuoteListVOSchema = typeof QuoteListVOSchema.infer

export const QuoteOfWgLevelSimpleVOSchema = type({
  'currency?': type('string').describe(''),
  'grand_total?': BigDecimalSchema,
  'project?': ProjectBaseVOSchema,
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quote_title?': type('string').describe(''),
  'rfq?': RfqBaseVOSchema,
  'status?': type('string').describe(''),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'transactional_currency?': type('string').describe(''),
  'transactional_grand_total?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO')

export type QuoteOfWgLevelSimpleVOSchema = typeof QuoteOfWgLevelSimpleVOSchema.infer

export const QuotePutPersistVOSchema = type({
  'action?': type('string').describe(''),
  'po_number?': type('string').describe(''),
  'quote_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'state_change_comments?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO')

export type QuotePutPersistVOSchema = typeof QuotePutPersistVOSchema.infer

export const RfeItemOptionVOSchema = type({
  'item_option_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity?': BigDecimalSchema,
  'quantity_index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
}).describe('Java type: com.noosh.nooshapi.vo.RfeItemOptionVO')

export type RfeItemOptionVOSchema = typeof RfeItemOptionVOSchema.infer

export const RfeItemSimpleEXTVOSchema = type({
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfe_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfe_item_options?': type(RfeItemOptionVOSchema).array().describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO')

export type RfeItemSimpleEXTVOSchema = typeof RfeItemSimpleEXTVOSchema.infer

export const RfeSuEstimateSimpleVOSchema = type({
  'supplier_estimates?': type(EstimateSimpleVOSchema).array().describe(''),
  'workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO')

export type RfeSuEstimateSimpleVOSchema = typeof RfeSuEstimateSimpleVOSchema.infer

export const RfeDetailsVOSchema = type({
  'description?': type('string').describe(''),
  'details?': type('string').describe(''),
  'estimate_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'estimators?': type('string[]').describe(''),
  'itemized_tax_and_shipping?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(''),
  'proposed_order_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'reference_number?': type('string').describe(''),
  'requestor?': type('string').describe(''),
  'rfe_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfe_items?': type(RfeItemSimpleEXTVOSchema).array().describe(''),
  'status?': type('string').describe(''),
  'submitted_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'supplier_estimates?': type(RfeSuEstimateSimpleVOSchema).array().describe(''),
  'title?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeDetailsVO')

export type RfeDetailsVOSchema = typeof RfeDetailsVOSchema.infer

export const RfeExpandVOSchema = type({
  'result?': RfeDetailsVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeExpandVO')

export type RfeExpandVOSchema = typeof RfeExpandVOSchema.infer

export const RfeItemSimpleVOSchema = type({
  'rfe_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO')

export type RfeItemSimpleVOSchema = typeof RfeItemSimpleVOSchema.infer

export const RfeSimpleVOSchema = type({
  'estimate_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'rfe_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfe_items?': type(RfeItemSimpleVOSchema).array().describe(''),
  'rfe_title?': type('string').describe(''),
  'supplier_estimates?': type(RfeSuEstimateSimpleVOSchema).array().describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeSimpleVO')

export type RfeSimpleVOSchema = typeof RfeSimpleVOSchema.infer

export const RfeListVOSchema = type({
  'results?': type(RfeSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfeListVO')

export type RfeListVOSchema = typeof RfeListVOSchema.infer

export const RfeSpecPOSchema = type({
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO')

export type RfeSpecPOSchema = typeof RfeSpecPOSchema.infer

export const RfePOSchema = type({
  'description?': type('string').describe(''),
  'details?': type('string').describe(''),
  'estimate_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'proposed_order_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'rfe_number?': type('string').describe(''),
  'rfe_title?': type('string').describe(''),
  'specs?': type(RfeSpecPOSchema).array().describe(''),
  'supplier_user_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.RfePO')

export type RfePOSchema = typeof RfePOSchema.infer

export const RfqItemBaseVOSchema = type({
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfq_item_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec?': ErgoSpecSimpleVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.RfqItemBaseVO')

export type RfqItemBaseVOSchema = typeof RfqItemBaseVOSchema.infer

export const RfqDetailsVOSchema = type({
  'comments?': type('string').describe(''),
  'description?': type('string').describe(''),
  'proposed_completion_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'quote_due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'quotes?': type(QuoteBaseVOSchema).array().describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'recipient_name?': type('string').describe(''),
  'requestor_name?': type('string').describe(''),
  'rfq_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfq_items?': type(RfqItemBaseVOSchema).array().describe(''),
  'rfq_title?': type('string').describe(''),
  'status?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqDetailsVO')

export type RfqDetailsVOSchema = typeof RfqDetailsVOSchema.infer

export const RfqExpandVOSchema = type({
  'result?': RfqDetailsVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqExpandVO')

export type RfqExpandVOSchema = typeof RfqExpandVOSchema.infer

export const RfqSimpleVOSchema = type({
  'quotes?': type(QuoteBaseVOSchema).array().describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'rfq_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'rfq_title?': type('string').describe(''),
  'status?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqSimpleVO')

export type RfqSimpleVOSchema = typeof RfqSimpleVOSchema.infer

export const RfqListVOSchema = type({
  'result?': type(RfqSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqListVO')

export type RfqListVOSchema = typeof RfqListVOSchema.infer

export const RfqVOSchema = type({
  'rfq_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RfqVO')

export type RfqVOSchema = typeof RfqVOSchema.infer

export const RoleSimpleVOSchema = type({
  'role_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'role_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RoleSimpleVO')

export type RoleSimpleVOSchema = typeof RoleSimpleVOSchema.infer

export const RoleListVOSchema = type({
  'result?': type(RoleSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.RoleListVO')

export type RoleListVOSchema = typeof RoleListVOSchema.infer

export const ShipmentRequestBaseVOSchema = type({
  'city?': type('string').describe(''),
  'company_name?': type('string').describe(''),
  'country?': type('string').describe(''),
  'country_code?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'description_or_title?': type('string').describe(''),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'is_use_spec_packaging?': type('boolean').describe(''),
  'last_name?': type('string').describe(''),
  'line_1?': type('string').describe(''),
  'line_2?': type('string').describe(''),
  'line_3?': type('string').describe(''),
  'location_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'middle_name?': type('string').describe(''),
  'postal?': type('string').describe(''),
  'proof_type?': type('string').describe(''),
  'qty_received?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_requested?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_shipped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'received_comments?': type('string').describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'requested_shipping_carrier?': type('string').describe(''),
  'requested_shipping_method?': type('string').describe(''),
  'shipped_comments?': type('string').describe(''),
  'shipped_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'shipped_in_units?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipped_in_uofm?': type('string').describe(''),
  'shipped_shipping_carrier?': type('string').describe(''),
  'shipped_shipping_method?': type('string').describe(''),
  'shipping_cost?': BigDecimalSchema,
  'shipping_instruction?': type('string').describe(''),
  'state?': type('string').describe(''),
  'tax?': BigDecimalSchema,
  'tracking_number?': type('string').describe(''),
  'type?': type('string').describe(''),
  'weight?': BigDecimalSchema,
  'weight_uofm?': type('string').describe(''),
  'work_phone_number?': type('string').describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO')

export type ShipmentRequestBaseVOSchema = typeof ShipmentRequestBaseVOSchema.infer

export const ShipmentDetailVOSchema = type({
  'locations?': type(ShipmentRequestBaseVOSchema).array().describe(''),
  'locations_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_received?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_requested?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_shipped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'shipment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipment_status?': type('string').describe(''),
  'shipped_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'spec?': SpecBaseVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentDetailVO')

export type ShipmentDetailVOSchema = typeof ShipmentDetailVOSchema.infer

export const ShipmentExpandVOSchema = type({
  'result?': ShipmentDetailVOSchema,
  'resut?': ShipmentDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentExpandVO')

export type ShipmentExpandVOSchema = typeof ShipmentExpandVOSchema.infer

export const ShipmentSimpleVOSchema = type({
  'locations_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_received?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_requested?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_shipped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'shipment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipment_status?': type('string').describe(''),
  'shipped_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'spec?': SpecBaseVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO')

export type ShipmentSimpleVOSchema = typeof ShipmentSimpleVOSchema.infer

export const ShipmentListVOSchema = type({
  'result?': type(ShipmentSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentListVO')

export type ShipmentListVOSchema = typeof ShipmentListVOSchema.infer

export const ShipmentLocationPersistVOSchema = type({
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'qty_received?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_requested?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'qty_shipped?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'received_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'shipped_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'shipping_cost?': BigDecimalSchema,
  'type?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO')

export type ShipmentLocationPersistVOSchema = typeof ShipmentLocationPersistVOSchema.infer

export const ShipmentLocationPostPersistVOSchema = type({
  'address_line1?': type('string').describe(''),
  'address_line2?': type('string').describe(''),
  'address_line3?': type('string').describe(''),
  'batch_label?': type('string').describe(''),
  'city?': type('string').describe(''),
  'company_name?': type('string').describe(''),
  'country_iso_code?': type('string').describe(''),
  'delivery_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'description_or_title?': type('string').describe(''),
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'inner_carton_label?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
  'outer_carton_label?': type('string').describe(''),
  'pallet_lablel?': type('string').describe(''),
  'poof_type?': type('string').describe(''),
  'postal_code?': type('string').describe(''),
  'request_type?': type('string').describe(''),
  'requested_quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipment_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'shipment_request_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'shipping_carrier?': type('string').describe(''),
  'shipping_instruction?': type('string').describe(''),
  'shpping_method?': type('string').describe(''),
  'spec_ids?': type('string').describe(''),
  'state?': type('string').describe(''),
  'work_phone_number?': type('string').describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO')

export type ShipmentLocationPostPersistVOSchema = typeof ShipmentLocationPostPersistVOSchema.infer

export const ShipmentLocationsPOSTVOSchema = type({
  'location_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'shipment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO')

export type ShipmentLocationsPOSTVOSchema = typeof ShipmentLocationsPOSTVOSchema.infer

export const ShipmentLocationsPOSTResultVOSchema = type({
  'results?': type(ShipmentLocationsPOSTVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO')

export type ShipmentLocationsPOSTResultVOSchema = typeof ShipmentLocationsPOSTResultVOSchema.infer

export const SpecHTTPStatusVOSchema = type({
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO')

export type SpecHTTPStatusVOSchema = typeof SpecHTTPStatusVOSchema.infer

export const UofmSimpleVOSchema = type({
  'is_default?': type('boolean').describe(''),
  'uofm_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'uofm_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UofmSimpleVO')

export type UofmSimpleVOSchema = typeof UofmSimpleVOSchema.infer

export const SpecSimpleVOSchema = scope({
  PersonVOSchema: PersonVOSchema,
  UofmSimpleVOSchema: UofmSimpleVOSchema,
  SpecSimpleVOSchema: [
    {
      'client_status?': ['string', '@', ''],
      'create_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(''),
      'created_by?': 'PersonVOSchema',
      'job_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(''),
      'reference_number?': ['string', '@', ''],
      'spec_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(''),
      'spec_name?': ['string', '@', ''],
      'spec_options_complete?': ['SpecSimpleVOSchema[]', '@', ''],
      'supplier_status?': ['string', '@', ''],
      'uofms?': ['UofmSimpleVOSchema[]', '@', ''],
      'user_state?': ['string', '@', ''],
    },
    '@',
    'Java type: com.noosh.nooshapi.vo.SpecSimpleVO',
  ],
}).export().SpecSimpleVOSchema

export type SpecSimpleVOSchema = typeof SpecSimpleVOSchema.infer

export const SpecListVOSchema = type({
  'results?': type(SpecSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecListVO')

export type SpecListVOSchema = typeof SpecListVOSchema.infer

export const SpecVersionPersistVOSchema = type({
  'description?': type('string').describe(''),
  'qty?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO')

export type SpecVersionPersistVOSchema = typeof SpecVersionPersistVOSchema.infer

export const SpecPersistVOSchema = type({
  'jsonBody?': type('boolean').describe(''),
  'product_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'sku?': type('string').describe(''),
  'spec_name?': type('string').describe(''),
  'spec_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO')

export type SpecPersistVOSchema = typeof SpecPersistVOSchema.infer

export const SpecSimplestVOSchema = type({
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecSimplestVO')

export type SpecSimplestVOSchema = typeof SpecSimplestVOSchema.infer

export const SpecTypeVOSchema = type({
  'spec_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_type_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecTypeVO')

export type SpecTypeVOSchema = typeof SpecTypeVOSchema.infer

export const SpecTemplateDetailVOSchema = type({
  'created_by?': PersonVOSchema,
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'is_active?': type('boolean').describe(''),
  'is_externally_published?': type('boolean').describe(''),
  'is_locked?': type('boolean').describe(''),
  'last_updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'product_type?': type('string').describe(''),
  'product_type_info?': ProductTypeVOSchema,
  'spec_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_template_name?': type('string').describe(''),
  'spec_type?': SpecTypeVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO')

export type SpecTemplateDetailVOSchema = typeof SpecTemplateDetailVOSchema.infer

export const SpecTemplateExpandVOSchema = type({
  'result?': SpecTemplateDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO')

export type SpecTemplateExpandVOSchema = typeof SpecTemplateExpandVOSchema.infer

export const SpecTemplateSimpleVOSchema = type({
  'created_by?': PersonVOSchema,
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'is_active?': type('boolean').describe(''),
  'is_externally_published?': type('boolean').describe(''),
  'is_locked?': type('boolean').describe(''),
  'last_updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'spec_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_template_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO')

export type SpecTemplateSimpleVOSchema = typeof SpecTemplateSimpleVOSchema.infer

export const SpecTemplateListVOSchema = type({
  'results?': type(SpecTemplateSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecTemplateListVO')

export type SpecTemplateListVOSchema = typeof SpecTemplateListVOSchema.infer

export const SpecTypeFieldsVOSchema = type('unknown').describe(
  'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsVO',
)

export type SpecTypeFieldsVOSchema = typeof SpecTypeFieldsVOSchema.infer

export const SpecTypeFieldsListVOSchema = type({
  'result?': SpecTypeFieldsVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO')

export type SpecTypeFieldsListVOSchema = typeof SpecTypeFieldsListVOSchema.infer

export const SpecTypePersistVOSchema = type({
  'prdType_labels?': type('string[]').describe(''),
  'spec_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO')

export type SpecTypePersistVOSchema = typeof SpecTypePersistVOSchema.infer

export const SpecUpdatePersistVOSchema = type({
  'inks_and_paper?': type(PropertyPersistVOSchema).array().describe(''),
  'product_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'sku?': type('string').describe(''),
  'spec_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO')

export type SpecUpdatePersistVOSchema = typeof SpecUpdatePersistVOSchema.infer

export const SpecVOSchema = type({
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SpecVO')

export type SpecVOSchema = typeof SpecVOSchema.infer

export const SupplierWorkgroupBasicVOSchema = type({
  'bu_supplier_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'bu_supplier_workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO')

export type SupplierWorkgroupBasicVOSchema = typeof SupplierWorkgroupBasicVOSchema.infer

export const SupplierWorkgroupDetailVOSchema = type({
  'additional_workgroups_contain_same_supplier?': type(SupplierWorkgroupBasicVOSchema)
    .array()
    .describe(''),
  'bu_supplier_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'bu_supplier_workgroup_name?': type('string').describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_name?': type('string').describe(''),
  'is_approved?': type('boolean').describe(''),
  'supplier_code?': type('string').describe(''),
  'supplier_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'supplier_workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO')

export type SupplierWorkgroupDetailVOSchema = typeof SupplierWorkgroupDetailVOSchema.infer

export const SupplierWorkgroupExpandVOSchema = type({
  'result?': SupplierWorkgroupDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO')

export type SupplierWorkgroupExpandVOSchema = typeof SupplierWorkgroupExpandVOSchema.infer

export const SupplierWorkgroupSimpleVOSchema = type({
  'bu_supplier_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'bu_supplier_workgroup_name?': type('string').describe(''),
  'client_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'client_workgroup_name?': type('string').describe(''),
  'is_approved?': type('boolean').describe(''),
  'supplier_code?': type('string').describe(''),
  'supplier_workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'supplier_workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO')

export type SupplierWorkgroupSimpleVOSchema = typeof SupplierWorkgroupSimpleVOSchema.infer

export const SupplierWorkgroupListVOSchema = type({
  'result?': type(SupplierWorkgroupSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO')

export type SupplierWorkgroupListVOSchema = typeof SupplierWorkgroupListVOSchema.infer

export const TaskCreatedVOSchema = type({
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO')

export type TaskCreatedVOSchema = typeof TaskCreatedVOSchema.infer

export const TaskDetailVOSchema = type({
  'actual_duration?': BigDecimalSchema,
  'actual_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'actual_hours?': BigDecimalSchema,
  'actual_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'assign_to?': PersonVOSchema,
  'baseline_duration?': BigDecimalSchema,
  'baseline_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'baseline_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'comments?': type('string').describe(''),
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_workgroup_name?': type('string').describe(''),
  'current_duration?': BigDecimalSchema,
  'description?': type('string').describe(''),
  'is_milestone?': type('boolean').describe(''),
  'last_updated_by?': PersonVOSchema,
  'mod_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'percent_complete?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(''),
  'plan_duration?': BigDecimalSchema,
  'plan_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'priority?': type('string').describe(''),
  'requested_by?': PersonVOSchema,
  'schedule_code?': type('string').describe(''),
  'status?': type('string').describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_name?': type('string').describe(''),
  'task_type?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskDetailVO')

export type TaskDetailVOSchema = typeof TaskDetailVOSchema.infer

export const TaskDetailWorkgroupLevelVOSchema = type({
  'actual_duration?': BigDecimalSchema,
  'actual_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'actual_hours?': BigDecimalSchema,
  'actual_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'assign_to?': PersonVOSchema,
  'baseline_duration?': BigDecimalSchema,
  'baseline_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'baseline_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'comments?': type('string').describe(''),
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'creator_workgroup_name?': type('string').describe(''),
  'current_duration?': BigDecimalSchema,
  'description?': type('string').describe(''),
  'is_milestone?': type('boolean').describe(''),
  'last_updated_by?': PersonVOSchema,
  'mod_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'percent_complete?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(''),
  'plan_duration?': BigDecimalSchema,
  'plan_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'priority?': type('string').describe(''),
  'project?': ProjectBaseVOSchema,
  'requested_by?': PersonVOSchema,
  'schedule_code?': type('string').describe(''),
  'status?': type('string').describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_name?': type('string').describe(''),
  'task_type?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO')

export type TaskDetailWorkgroupLevelVOSchema = typeof TaskDetailWorkgroupLevelVOSchema.infer

export const TaskExpandVOSchema = type({
  'result?': TaskDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskExpandVO')

export type TaskExpandVOSchema = typeof TaskExpandVOSchema.infer

export const TaskExpandWorkgroupLevelVOSchema = type({
  'result?': TaskDetailWorkgroupLevelVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO')

export type TaskExpandWorkgroupLevelVOSchema = typeof TaskExpandWorkgroupLevelVOSchema.infer

export const TaskSimpleVOSchema = type({
  'actual_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'actual_hours?': BigDecimalSchema,
  'actual_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'assign_to?': PersonVOSchema,
  'baseline_duration?': BigDecimalSchema,
  'baseline_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'baseline_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'current_duration?': BigDecimalSchema,
  'is_milestone?': type('boolean').describe(''),
  'mod_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'priority?': type('string').describe(''),
  'schedule_code?': type('string').describe(''),
  'status?': type('string').describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_name?': type('string').describe(''),
  'task_type?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskSimpleVO')

export type TaskSimpleVOSchema = typeof TaskSimpleVOSchema.infer

export const TaskListVOSchema = type({
  'results?': type(TaskSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskListVO')

export type TaskListVOSchema = typeof TaskListVOSchema.infer

export const TaskPersistVOSchema = type({
  'actual_duration?': type('number').describe(''),
  'actual_duration_hour?': type('number').describe(''),
  'actual_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'actual_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'assign_to_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'comments?': type('string').describe(''),
  'contributors?': type('string').describe(''),
  'custom_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'description?': type('string').describe(''),
  'name?': type('string').describe(''),
  'percentage_complete?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'revised_duration?': type('number').describe(''),
  'revised_duration_hour?': type('number').describe(''),
  'revised_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'revised_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO')

export type TaskPersistVOSchema = typeof TaskPersistVOSchema.infer

export const TaskPriorityVOSchema = type({
  'task_priority_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_priority_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskPriorityVO')

export type TaskPriorityVOSchema = typeof TaskPriorityVOSchema.infer

export const TaskPriorityListVOSchema = type({
  'results?': type(TaskPriorityVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskPriorityListVO')

export type TaskPriorityListVOSchema = typeof TaskPriorityListVOSchema.infer

export const TaskStatusVOSchema = type({
  'task_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_status_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskStatusVO')

export type TaskStatusVOSchema = typeof TaskStatusVOSchema.infer

export const TaskStatusListVOSchema = type({
  'results?': type(TaskStatusVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskStatusListVO')

export type TaskStatusListVOSchema = typeof TaskStatusListVOSchema.infer

export const TaskTimeCardVOSchema = type({
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskTimeCardVO')

export type TaskTimeCardVOSchema = typeof TaskTimeCardVOSchema.infer

export const TaskTypeSimpleVOSchema = type({
  'task_type?': type('string').describe(''),
  'task_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO')

export type TaskTypeSimpleVOSchema = typeof TaskTypeSimpleVOSchema.infer

export const TaskTypeListVOSchema = type({
  'results?': type(TaskTypeSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskTypeListVO')

export type TaskTypeListVOSchema = typeof TaskTypeListVOSchema.infer

export const TaskWorkgroupLevelSimpleVOSchema = type({
  'actual_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'actual_hours?': BigDecimalSchema,
  'actual_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'assign_to?': PersonVOSchema,
  'baseline_duration?': BigDecimalSchema,
  'baseline_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'baseline_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'current_duration?': BigDecimalSchema,
  'is_milestone?': type('boolean').describe(''),
  'mod_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'plan_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'priority?': type('string').describe(''),
  'project?': ProjectBaseVOSchema,
  'schedule_code?': type('string').describe(''),
  'status?': type('string').describe(''),
  'task_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'task_name?': type('string').describe(''),
  'task_type?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO')

export type TaskWorkgroupLevelSimpleVOSchema = typeof TaskWorkgroupLevelSimpleVOSchema.infer

export const TaskWorkgroupLevelListVOSchema = type({
  'results?': type(TaskWorkgroupLevelSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO')

export type TaskWorkgroupLevelListVOSchema = typeof TaskWorkgroupLevelListVOSchema.infer

export const TeamMemberBaseInfVOSchema = type({
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
  'teammember_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO')

export type TeamMemberBaseInfVOSchema = typeof TeamMemberBaseInfVOSchema.infer

export const TeamMemberSimpleVOSchema = type({
  'company_name?': type('string').describe(''),
  'name?': type('string').describe(''),
  'phone?': type('string').describe(''),
  'role?': type('string').describe(''),
  'teammember_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO')

export type TeamMemberSimpleVOSchema = typeof TeamMemberSimpleVOSchema.infer

export const TeamMemberListVOSchema = type({
  'results?': type(TeamMemberSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamMemberListVO')

export type TeamMemberListVOSchema = typeof TeamMemberListVOSchema.infer

export const TeamMemberPOSchema = type({
  'role_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'team_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO')

export type TeamMemberPOSchema = typeof TeamMemberPOSchema.infer

export const UserPersonVOSchema = type({
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UserPersonVO')

export type UserPersonVOSchema = typeof UserPersonVOSchema.infer

export const TeamTemplateItemVOSchema = type({
  'role?': RoleSimpleVOSchema,
  'user?': UserPersonVOSchema,
}).describe('Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO')

export type TeamTemplateItemVOSchema = typeof TeamTemplateItemVOSchema.infer

export const TeamTemplateDetailVOSchema = type({
  'team_teample_item?': type(TeamTemplateItemVOSchema).array().describe(''),
  'team_template_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'team_template_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO')

export type TeamTemplateDetailVOSchema = typeof TeamTemplateDetailVOSchema.infer

export const TeamTemplateExpandVOSchema = type({
  'results?': TeamTemplateDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO')

export type TeamTemplateExpandVOSchema = typeof TeamTemplateExpandVOSchema.infer

export const TeamTemplateListVOSchema = type({
  'results?': type(TeamTemplateSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TeamTemplateListVO')

export type TeamTemplateListVOSchema = typeof TeamTemplateListVOSchema.infer

export const TimeCardLineVOSchema = type({
  'activity_name?': type('string').describe(''),
  'day1_hours_spent?': BigDecimalSchema,
  'day2_hours_spent?': BigDecimalSchema,
  'day3_hours_spent?': BigDecimalSchema,
  'day4_hours_spent?': BigDecimalSchema,
  'day5_hours_spent?': BigDecimalSchema,
  'day6_hours_spent?': BigDecimalSchema,
  'day7_hours_spent?': BigDecimalSchema,
  'project?': ProjectTimeCardVOSchema,
  'task?': TaskTimeCardVOSchema,
  'time_card_line_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'total_hours_spent?': BigDecimalSchema,
}).describe('Java type: com.noosh.nooshapi.vo.TimeCardLineVO')

export type TimeCardLineVOSchema = typeof TimeCardLineVOSchema.infer

export const TimeCardDetailVOSchema = type({
  'billable_hours?': BigDecimalSchema,
  'is_submit?': type('boolean').describe(''),
  'last_updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'no_of_workdays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'nonbillable_hours?': BigDecimalSchema,
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'time_card_line?': type(TimeCardLineVOSchema).array().describe(''),
  'timecard_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'total_hours?': BigDecimalSchema,
  'week_beginning?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TimeCardDetailVO')

export type TimeCardDetailVOSchema = typeof TimeCardDetailVOSchema.infer

export const TimeCardSimpleVOSchema = type({
  'is_submit?': type('boolean').describe(''),
  'last_updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'no_of_workdays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'timecard_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'total_hours?': BigDecimalSchema,
  'week_beginning?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO')

export type TimeCardSimpleVOSchema = typeof TimeCardSimpleVOSchema.infer

export const TimeCardListVOSchema = type({
  'results?': type(TimeCardSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TimeCardListVO')

export type TimeCardListVOSchema = typeof TimeCardListVOSchema.infer

export const TimeCardReceivedDetailVOSchema = type({
  'billable_hours?': BigDecimalSchema,
  'is_submit?': type('boolean').describe(''),
  'last_updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'no_of_workdays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '',
  ),
  'nonbillable_hours?': BigDecimalSchema,
  'owner?': PersonVOSchema,
  'submit_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'time_card_line?': type(TimeCardLineVOSchema).array().describe(''),
  'timecard_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'total_hours?': BigDecimalSchema,
  'week_beginning?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO')

export type TimeCardReceivedDetailVOSchema = typeof TimeCardReceivedDetailVOSchema.infer

export const UserDetailsVOSchema = type({
  'address?': MapSchema,
  'company_name?': type('string').describe(''),
  'email?': type('string').describe(''),
  'fax_number?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'locale?': type('string').describe(''),
  'middle_name?': type('string').describe(''),
  'organization?': type('string').describe(''),
  'phone_number?': type('string').describe(''),
  'time_zone?': type('string').describe(''),
  'title?': type('string').describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UserDetailsVO')

export type UserDetailsVOSchema = typeof UserDetailsVOSchema.infer

export const UserDetailsExpandVOSchema = type({
  'result?': UserDetailsVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO')

export type UserDetailsExpandVOSchema = typeof UserDetailsExpandVOSchema.infer

export const V1x1SpecPamAndAttPOSchema = type({
  'attribute_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'attribute_value?': ObjectSchema,
  'label?': type('string').describe(''),
  'param_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'param_name?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO')

export type V1x1SpecPamAndAttPOSchema = typeof V1x1SpecPamAndAttPOSchema.infer

export const V1x1ProperyPOSchema = type({
  'property_attributes?': type(V1x1SpecPamAndAttPOSchema).array().describe(''),
  'property_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'property_name?': type('string').describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO')

export type V1x1ProperyPOSchema = typeof V1x1ProperyPOSchema.infer

export const V1X1SpecUpdatingPOSchema = type({
  'first_level_custom_fields?': V1x1ProperyPOSchema,
  'header_custom_fields?': V1x1ProperyPOSchema,
  'product_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'second_level_custom_fields?': type(V1x1ProperyPOSchema).array().describe(''),
  'sku?': type('string').describe(''),
  'spec_name?': type('string').describe(''),
  'spec_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO')

export type V1X1SpecUpdatingPOSchema = typeof V1X1SpecUpdatingPOSchema.infer

export const V1x1InvitedTeamMemberVOSchema = type({
  'role?': RoleSimpleVOSchema,
  'team_member_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'user?': UserPersonVOSchema,
  'was_invited_before?': type('boolean').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO')

export type V1x1InvitedTeamMemberVOSchema = typeof V1x1InvitedTeamMemberVOSchema.infer

export const V1x1InvitedTeamMemberResultsVOSchema = type({
  'results?': type(V1x1InvitedTeamMemberVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO')

export type V1x1InvitedTeamMemberResultsVOSchema = typeof V1x1InvitedTeamMemberResultsVOSchema.infer

export const V1x1SpecPamAndAttVOSchema = type({
  'attribute_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'attribute_value?': ObjectSchema,
  'label?': type('string').describe(''),
  'param_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'param_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO')

export type V1x1SpecPamAndAttVOSchema = typeof V1x1SpecPamAndAttVOSchema.infer

export const V1x1ProperyVOSchema = type({
  'property_attributes?': type(V1x1SpecPamAndAttVOSchema).array().describe(''),
  'property_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'property_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO')

export type V1x1ProperyVOSchema = typeof V1x1ProperyVOSchema.infer

export const V1x1SpecDetailVOSchema = type({
  'client_status?': type('string').describe(''),
  'create_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'created_by?': PersonVOSchema,
  'first_level_custom_fields?': V1x1ProperyVOSchema,
  'header_custom_fields?': V1x1ProperyVOSchema,
  'job_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(''),
  'product_type?': type('string').describe(''),
  'product_type_info?': ProductTypeVOSchema,
  'quantity_1?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_2?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_3?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_4?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'quantity_5?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'reference_number?': type('string').describe(''),
  'second_level_custom_fields?': type(V1x1ProperyVOSchema).array().describe(''),
  'sku?': type('string').describe(''),
  'spec_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'spec_name?': type('string').describe(''),
  'spec_options?': type(SpecSimplestVOSchema).array().describe(''),
  'spec_options_complete?': type(SpecSimpleVOSchema).array().describe(''),
  'spec_original?': SpecSimplestVOSchema,
  'spec_type?': SpecTypeVOSchema,
  'supplier_status?': type('string').describe(''),
  'uofms?': type(UofmSimpleVOSchema).array().describe(''),
  'user_state?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO')

export type V1x1SpecDetailVOSchema = typeof V1x1SpecDetailVOSchema.infer

export const V1x1SpecExpandVOSchema = type({
  'result?': V1x1SpecDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO')

export type V1x1SpecExpandVOSchema = typeof V1x1SpecExpandVOSchema.infer

export const WgSpecPrdTypeRegPersistVOSchema = type({
  'enableDifferentiatePrdTypePreference?': type('boolean').describe(''),
  'spec_prdType_list?': type(SpecTypePersistVOSchema).array().describe(''),
}).describe('Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO')

export type WgSpecPrdTypeRegPersistVOSchema = typeof WgSpecPrdTypeRegPersistVOSchema.infer

export const WgTaskStatusVOSchema = type({
  'description?': type('string').describe(''),
  'is_active?': type('boolean').describe(''),
  'is_default?': type('boolean').describe(''),
  'task_status_name?': type('string').describe(''),
  'tasks_status_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WgTaskStatusVO')

export type WgTaskStatusVOSchema = typeof WgTaskStatusVOSchema.infer

export const WgTaskStatusListVOSchema = type({
  'result?': type(WgTaskStatusVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO')

export type WgTaskStatusListVOSchema = typeof WgTaskStatusListVOSchema.infer

export const WorkgroupAttributeVOSchema = type({
  'is_checked?': type('boolean').describe(''),
  'label?': type('string').describe(''),
  'product_type_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO')

export type WorkgroupAttributeVOSchema = typeof WorkgroupAttributeVOSchema.infer

export const WorkgroupAttributeListVOSchema = type({
  'result?': type(WorkgroupAttributeVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO')

export type WorkgroupAttributeListVOSchema = typeof WorkgroupAttributeListVOSchema.infer

export const WorkgroupDetailVOSchema = type({
  'address_line1?': type('string').describe(''),
  'address_line2?': type('string').describe(''),
  'address_line3?': type('string').describe(''),
  'city?': type('string').describe(''),
  'country?': type('string').describe(''),
  'country_code?': type('string').describe(''),
  'custom_fields?': type(PropertyPaAndAttVOSchema).array().describe(''),
  'default_currency?': type('string').describe(''),
  'portal?': type('string').describe(''),
  'postal?': type('string').describe(''),
  'state?': type('string').describe(''),
  'workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO')

export type WorkgroupDetailVOSchema = typeof WorkgroupDetailVOSchema.infer

export const WorkgroupExpandVOSchema = type({
  'result?': WorkgroupDetailVOSchema,
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO')

export type WorkgroupExpandVOSchema = typeof WorkgroupExpandVOSchema.infer

export const WorkgroupHTTPStatusVOSchema = type({
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
  'workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO')

export type WorkgroupHTTPStatusVOSchema = typeof WorkgroupHTTPStatusVOSchema.infer

export const WorkgroupSimpleVOSchema = type({
  'is_default?': type('boolean').describe(''),
  'parent_workgroup?': WorkgroupBaseVOSchema,
  'workgroup_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO')

export type WorkgroupSimpleVOSchema = typeof WorkgroupSimpleVOSchema.infer

export const WorkgroupListVOSchema = type({
  'results?': type(WorkgroupSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupListVO')

export type WorkgroupListVOSchema = typeof WorkgroupListVOSchema.infer

export const WorkgroupMembersSimpleVOSchema = type({
  'email?': type('string').describe(''),
  'first_name?': type('string').describe(''),
  'last_name?': type('string').describe(''),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO')

export type WorkgroupMembersSimpleVOSchema = typeof WorkgroupMembersSimpleVOSchema.infer

export const WorkgroupMembersListVOSchema = type({
  'results?': type(WorkgroupMembersSimpleVOSchema).array().describe(''),
  'status_code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(''),
  'status_reason?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO')

export type WorkgroupMembersListVOSchema = typeof WorkgroupMembersListVOSchema.infer

export const WorkgroupUpdPersistVOSchema = type({
  'address_line1?': type('string').describe(''),
  'address_line2?': type('string').describe(''),
  'address_line3?': type('string').describe(''),
  'city?': type('string').describe(''),
  'country?': type('string').describe(''),
  'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
  'decimal_places?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(''),
  'postal?': type('string').describe(''),
  'state?': type('string').describe(''),
  'workgroup_name?': type('string').describe(''),
}).describe('Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO')

export type WorkgroupUpdPersistVOSchema = typeof WorkgroupUpdPersistVOSchema.infer
