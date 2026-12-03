import * as v from 'valibot'

export const CaIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('The internal Alpaca identifier of the corporate action.'),
)

export type CaIdSchema = v.InferOutput<typeof CaIdSchema>

export const ProcessDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The date when the corporate action is processed by Alpaca.'),
)

export type ProcessDateSchema = v.InferOutput<typeof ProcessDateSchema>

export const CaEventBaseSchema = v.pipe(
  v.object({ id: CaIdSchema, process_date: ProcessDateSchema }),
  v.description(
    'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
  ),
)

export type CaEventBaseSchema = v.InferOutput<typeof CaEventBaseSchema>

export const CurrencySchema = v.pipe(
  v.string(),
  v.description(
    'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
  ),
)

export type CurrencySchema = v.InferOutput<typeof CurrencySchema>

export const ExDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The ex-date marks the cutoff point for shareholders to be credited.'),
)

export type ExDateSchema = v.InferOutput<typeof ExDateSchema>

export const IsinSchema = v.pipe(
  v.string(),
  v.description(
    'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
  ),
)

export type IsinSchema = v.InferOutput<typeof IsinSchema>

export const PayableDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The date when the corporate action benefit is paid or distributed.'),
)

export type PayableDateSchema = v.InferOutput<typeof PayableDateSchema>

export const RecordDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The date shareholders must own shares to receive the benefit.'),
)

export type RecordDateSchema = v.InferOutput<typeof RecordDateSchema>

export const CaEventCapitalGainsDistributionSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      ex_date: ExDateSchema,
      isin: v.optional(IsinSchema),
      long_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Long-term capital-gains payment per share, as a decimal string.'),
          v.metadata({ examples: ['1.4372'] }),
        ),
      ),
      payable_date: v.optional(PayableDateSchema),
      record_date: v.optional(RecordDateSchema),
      short_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Short-term capital-gains payment per share, as a decimal string.'),
          v.metadata({ examples: ['0.1051'] }),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('Ticker paying the distribution.')),
    }),
  ]),
  v.description(
    'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
  ),
)

export type CaEventCapitalGainsDistributionSchema = v.InferOutput<
  typeof CaEventCapitalGainsDistributionSchema
>

export const CaEventCashDividendSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      due_bill_off_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('End of the due-bill period.'),
        ),
      ),
      due_bill_on_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Start of the due-bill period.'),
        ),
      ),
      ex_date: ExDateSchema,
      foreign: v.pipe(v.boolean(), v.description('`true` if the issuer is not US-based.')),
      isin: v.optional(IsinSchema),
      payable_date: v.optional(PayableDateSchema),
      rate: v.pipe(
        v.string(),
        v.description('Cash paid per share, as a decimal string.'),
        v.metadata({ examples: ['0.24'] }),
      ),
      record_date: v.optional(RecordDateSchema),
      special: v.pipe(
        v.boolean(),
        v.description(
          "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
        ),
      ),
      sub_type: v.optional(
        v.pipe(
          v.picklist(['interest', 'return_of_capital']),
          v.description('Optional sub-classification of the dividend.'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('Ticker paying the dividend.')),
    }),
  ]),
  v.description(
    'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventCashDividendSchema = v.InferOutput<typeof CaEventCashDividendSchema>

export const EffectiveDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The effective date marks the cutoff point for shareholders to be credited.'),
)

export type EffectiveDateSchema = v.InferOutput<typeof EffectiveDateSchema>

export const CaEventCashMergerSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      acquiree_cusip: v.pipe(v.string(), v.description('CUSIP of the company being bought.')),
      acquiree_isin: v.optional(IsinSchema),
      acquiree_symbol: v.pipe(
        v.string(),
        v.description('Ticker being bought (will disappear after the merger).'),
      ),
      acquirer_cusip: v.optional(v.pipe(v.string(), v.description("Buyer's CUSIP."))),
      acquirer_isin: v.optional(IsinSchema),
      acquirer_symbol: v.optional(
        v.pipe(v.string(), v.description("Buyer's ticker (the surviving company).")),
      ),
      currency: v.optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: v.optional(PayableDateSchema),
      rate: v.pipe(
        v.string(),
        v.description('Cash paid per share of the acquired company, as a decimal string.'),
        v.metadata({ examples: ['42.50'] }),
      ),
    }),
  ]),
  v.description(
    'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventCashMergerSchema = v.InferOutput<typeof CaEventCashMergerSchema>

export const CaEventEquityPartialCallSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.optional(v.pipe(v.string(), v.description('CUSIP of the security.'))),
      dividend_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Dividend rate associated with the called shares, as a decimal string.'),
          v.metadata({ examples: ['0.05'] }),
        ),
      ),
      isin: v.optional(IsinSchema),
      lottery_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('When the lottery drawing happens.'),
        ),
      ),
      lottery_type: v.optional(
        v.pipe(
          v.picklist(['original', 'supplemental']),
          v.description('How called shares were allocated among holders.'),
        ),
      ),
      payable_date: v.optional(PayableDateSchema),
      price: v.optional(
        v.pipe(
          v.string(),
          v.description('Price paid per called share, as a decimal string.'),
          v.metadata({ examples: ['15.00'] }),
        ),
      ),
      record_date: v.optional(RecordDateSchema),
      results_publication_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('When the lottery results are published.'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('Ticker being partially called.')),
    }),
  ]),
  v.description(
    'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventEquityPartialCallSchema = v.InferOutput<typeof CaEventEquityPartialCallSchema>

export const DueBillRedemptionDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The date when due bill obligations are redeemed.'),
)

export type DueBillRedemptionDateSchema = v.InferOutput<typeof DueBillRedemptionDateSchema>

export const CaEventForwardSplitSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      due_bill_redemption_date: v.optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      isin: v.optional(IsinSchema),
      new_rate: v.pipe(
        v.string(),
        v.description('Shares after the split, as a decimal string.'),
        v.metadata({ examples: ['4'] }),
      ),
      old_rate: v.pipe(
        v.string(),
        v.description('Shares before the split, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      payable_date: v.optional(PayableDateSchema),
      record_date: v.optional(RecordDateSchema),
      symbol: v.pipe(v.string(), v.description('Ticker being split.')),
    }),
  ]),
  v.description(
    'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventForwardSplitSchema = v.InferOutput<typeof CaEventForwardSplitSchema>

export const CaEventNameChangeSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      new_cusip: v.pipe(v.string(), v.description('CUSIP after the change.')),
      new_isin: v.optional(IsinSchema),
      new_symbol: v.pipe(v.string(), v.description('Ticker after the change.')),
      old_cusip: v.pipe(v.string(), v.description('CUSIP before the change.')),
      old_isin: v.optional(IsinSchema),
      old_symbol: v.pipe(v.string(), v.description('Ticker before the change.')),
    }),
  ]),
  v.description(
    'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  ),
)

export type CaEventNameChangeSchema = v.InferOutput<typeof CaEventNameChangeSchema>

export const CaEventRedemptionSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      isin: v.optional(IsinSchema),
      payable_date: v.optional(PayableDateSchema),
      rate: v.pipe(
        v.string(),
        v.description('Cash paid per share, as a decimal string.'),
        v.metadata({ examples: ['25.00'] }),
      ),
      symbol: v.pipe(v.string(), v.description('Ticker being redeemed.')),
    }),
  ]),
  v.description(
    'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventRedemptionSchema = v.InferOutput<typeof CaEventRedemptionSchema>

export const CaEventReorganizationStockMovementSchema = v.pipe(
  v.strictObject({
    cusip: v.pipe(v.string(), v.description('Replacement CUSIP.')),
    isin: v.optional(IsinSchema),
    new_rate: v.pipe(
      v.string(),
      v.description('Replacement shares delivered per `source_rate`, as a decimal string.'),
      v.metadata({ examples: ['1'] }),
    ),
    source_rate: v.pipe(
      v.string(),
      v.description('Source shares required for each `new_rate`, as a decimal string.'),
      v.metadata({ examples: ['10'] }),
    ),
    symbol: v.pipe(v.string(), v.description('Replacement ticker.')),
  }),
  v.description(
    'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
  ),
)

export type CaEventReorganizationStockMovementSchema = v.InferOutput<
  typeof CaEventReorganizationStockMovementSchema
>

export const CaEventReorganizationSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      cash_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Cash paid per source share, as a decimal string.'),
          v.metadata({ examples: ['5.00'] }),
        ),
      ),
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the original security.')),
      effective_date: EffectiveDateSchema,
      isin: v.optional(IsinSchema),
      payable_date: v.optional(PayableDateSchema),
      stock_movements: v.optional(
        v.pipe(
          v.array(CaEventReorganizationStockMovementSchema),
          v.description('One entry per replacement security delivered to holders.'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('Ticker undergoing the reorganization.')),
    }),
  ]),
  v.description(
    'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventReorganizationSchema = v.InferOutput<typeof CaEventReorganizationSchema>

export const CaEventReverseSplitSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      ex_date: ExDateSchema,
      new_cusip: v.pipe(v.string(), v.description('CUSIP after the split.')),
      new_isin: v.optional(IsinSchema),
      new_rate: v.pipe(
        v.string(),
        v.description('Shares after the split, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      new_symbol: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
          ),
        ),
      ),
      old_cusip: v.pipe(v.string(), v.description('CUSIP before the split.')),
      old_isin: v.optional(IsinSchema),
      old_rate: v.pipe(
        v.string(),
        v.description('Shares before the split, as a decimal string.'),
        v.metadata({ examples: ['10'] }),
      ),
      payable_date: v.optional(PayableDateSchema),
      record_date: v.optional(RecordDateSchema),
      symbol: v.pipe(v.string(), v.description('Ticker being split.')),
    }),
  ]),
  v.description(
    'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventReverseSplitSchema = v.InferOutput<typeof CaEventReverseSplitSchema>

export const ExpirationDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)

export type ExpirationDateSchema = v.InferOutput<typeof ExpirationDateSchema>

export const CaEventRightsDistributionSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      ex_date: ExDateSchema,
      expiration_date: v.optional(ExpirationDateSchema),
      new_cusip: v.pipe(v.string(), v.description('CUSIP of the new right.')),
      new_isin: v.optional(IsinSchema),
      new_symbol: v.pipe(v.string(), v.description('Ticker of the new right/warrant.')),
      payable_date: PayableDateSchema,
      rate: v.pipe(
        v.string(),
        v.description('Rights given per share you own, as a decimal string.'),
        v.metadata({ examples: ['0.25'] }),
      ),
      record_date: v.optional(RecordDateSchema),
      source_cusip: v.pipe(v.string(), v.description('CUSIP of the underlying ticker.')),
      source_isin: v.optional(IsinSchema),
      source_symbol: v.pipe(v.string(), v.description('Ticker whose holders receive the rights.')),
    }),
  ]),
  v.description(
    'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventRightsDistributionSchema = v.InferOutput<typeof CaEventRightsDistributionSchema>

export const CaEventSpinOffSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      due_bill_redemption_date: v.optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      new_cusip: v.pipe(v.string(), v.description('CUSIP of the new spin-off company.')),
      new_isin: v.optional(IsinSchema),
      new_rate: v.pipe(
        v.string(),
        v.description(
          'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
        ),
        v.metadata({ examples: ['0.5'] }),
      ),
      new_symbol: v.pipe(v.string(), v.description('Ticker of the new spin-off company.')),
      payable_date: v.optional(PayableDateSchema),
      record_date: v.optional(RecordDateSchema),
      source_cusip: v.pipe(v.string(), v.description('Parent CUSIP.')),
      source_isin: v.optional(IsinSchema),
      source_rate: v.pipe(
        v.string(),
        v.description('Parent shares required per ratio unit, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      source_symbol: v.pipe(v.string(), v.description("Parent company's ticker.")),
    }),
  ]),
  v.description(
    'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventSpinOffSchema = v.InferOutput<typeof CaEventSpinOffSchema>

export const CaEventStockAndCashMergerSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      acquiree_cusip: v.pipe(v.string(), v.description('CUSIP of the company being bought.')),
      acquiree_isin: v.optional(IsinSchema),
      acquiree_rate: v.pipe(
        v.string(),
        v.description('Bought-side ratio, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      acquiree_symbol: v.pipe(v.string(), v.description('Ticker being bought (will disappear).')),
      acquirer_cusip: v.pipe(v.string(), v.description("Buyer's CUSIP.")),
      acquirer_isin: v.optional(IsinSchema),
      acquirer_rate: v.pipe(
        v.string(),
        v.description('Buyer shares given per unit ratio, as a decimal string.'),
        v.metadata({ examples: ['0.5'] }),
      ),
      acquirer_symbol: v.pipe(v.string(), v.description("Buyer's ticker (the surviving company).")),
      cash_rate: v.pipe(
        v.string(),
        v.description('Extra cash paid per share of the acquired company, as a decimal string.'),
        v.metadata({ examples: ['10.00'] }),
      ),
      currency: v.optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: v.optional(PayableDateSchema),
    }),
  ]),
  v.description(
    'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventStockAndCashMergerSchema = v.InferOutput<typeof CaEventStockAndCashMergerSchema>

export const CaEventStockDividendSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      ex_date: ExDateSchema,
      isin: v.optional(IsinSchema),
      payable_date: v.optional(PayableDateSchema),
      rate: v.pipe(
        v.string(),
        v.description('Extra shares received per share held, as a decimal string.'),
        v.metadata({ examples: ['0.05'] }),
      ),
      record_date: v.optional(RecordDateSchema),
      symbol: v.pipe(v.string(), v.description('Ticker paying the stock dividend.')),
    }),
  ]),
  v.description(
    'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventStockDividendSchema = v.InferOutput<typeof CaEventStockDividendSchema>

export const CaEventStockMergerSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      acquiree_cusip: v.pipe(v.string(), v.description('CUSIP of the company being bought.')),
      acquiree_isin: v.optional(IsinSchema),
      acquiree_rate: v.pipe(
        v.string(),
        v.description('Bought-side ratio, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      acquiree_symbol: v.pipe(v.string(), v.description('Ticker being bought (will disappear).')),
      acquirer_cusip: v.pipe(v.string(), v.description("Buyer's CUSIP.")),
      acquirer_isin: v.optional(IsinSchema),
      acquirer_rate: v.pipe(
        v.string(),
        v.description('Buyer-side ratio, as a decimal string.'),
        v.metadata({ examples: ['0.75'] }),
      ),
      acquirer_symbol: v.pipe(v.string(), v.description("Buyer's ticker (the surviving company).")),
      currency: v.optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: v.optional(PayableDateSchema),
    }),
  ]),
  v.description(
    'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventStockMergerSchema = v.InferOutput<typeof CaEventStockMergerSchema>

export const CaEventUnitSplitSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      alternate_cusip: v.pipe(v.string(), v.description('CUSIP of the secondary leg.')),
      alternate_isin: v.optional(IsinSchema),
      alternate_rate: v.pipe(
        v.string(),
        v.description('Secondary-leg shares delivered per unit, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      alternate_symbol: v.pipe(
        v.string(),
        v.description('Ticker of the secondary leg (usually a warrant).'),
      ),
      currency: v.optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      new_cusip: v.pipe(v.string(), v.description('CUSIP of the primary leg.')),
      new_isin: v.optional(IsinSchema),
      new_rate: v.pipe(
        v.string(),
        v.description('Primary-leg shares delivered per unit, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      new_symbol: v.pipe(
        v.string(),
        v.description('Ticker of the primary leg (usually the common share).'),
      ),
      old_cusip: v.pipe(v.string(), v.description('CUSIP of the unit.')),
      old_isin: v.optional(IsinSchema),
      old_rate: v.pipe(
        v.string(),
        v.description('Units per ratio unit, as a decimal string.'),
        v.metadata({ examples: ['1'] }),
      ),
      old_symbol: v.pipe(v.string(), v.description('Ticker of the unit being split.')),
      payable_date: v.optional(PayableDateSchema),
    }),
  ]),
  v.description(
    'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  ),
)

export type CaEventUnitSplitSchema = v.InferOutput<typeof CaEventUnitSplitSchema>

export const CaEventWorthlessRemovalSchema = v.pipe(
  v.intersect([
    CaEventBaseSchema,
    v.object({
      currency: v.optional(CurrencySchema),
      cusip: v.pipe(v.string(), v.description('CUSIP of the security.')),
      isin: v.optional(IsinSchema),
      symbol: v.pipe(v.string(), v.description('Ticker being removed.')),
    }),
  ]),
  v.description(
    'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  ),
)

export type CaEventWorthlessRemovalSchema = v.InferOutput<typeof CaEventWorthlessRemovalSchema>

export const CapitalGainsDistributionSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    long_term_rate: v.optional(
      v.pipe(v.number(), v.description('Long-term capital-gain payment per share.')),
    ),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: v.optional(RecordDateSchema),
    short_term_rate: v.optional(
      v.pipe(v.number(), v.description('Short-term capital-gain payment per share.')),
    ),
    symbol: v.string(),
  }),
  v.description(
    'Capital gains distribution paid by a fund. A single event may carry a long-term\nleg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when\ncombined. At least one of the two rates is always present.\n',
  ),
  v.metadata({
    examples: [
      {
        currency: 'USD',
        cusip: '36261K509',
        ex_date: '2025-12-26',
        id: '98c905a1-08c7-450c-8669-b8e7aee8b44d',
        isin: 'US36261K5090',
        long_term_rate: 0.45855,
        payable_date: '2026-01-09',
        process_date: '2026-01-08',
        record_date: '2025-12-29',
        short_term_rate: 0.11019,
        symbol: 'GCAD',
      },
    ],
  }),
)

export type CapitalGainsDistributionSchema = v.InferOutput<typeof CapitalGainsDistributionSchema>

export const CashDividendSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    due_bill_off_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    due_bill_on_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ex_date: ExDateSchema,
    foreign: v.boolean(),
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: v.number(),
    record_date: v.optional(RecordDateSchema),
    special: v.boolean(),
    sub_type: v.optional(
      v.pipe(
        v.picklist(['interest', 'return_of_capital']),
        v.description('Sub-type of the cash dividend.'),
      ),
    ),
    symbol: v.string(),
  }),
  v.description('Cash dividend.'),
  v.metadata({
    examples: [
      {
        cusip: '319829107',
        ex_date: '2023-05-04',
        foreign: false,
        id: '11cfd108-292e-4cc6-bfbf-5999cdbc4029',
        payable_date: '2023-05-19',
        process_date: '2023-05-19',
        rate: 0.125,
        record_date: '2023-05-05',
        special: false,
        symbol: 'FCF',
      },
    ],
  }),
)

export type CashDividendSchema = v.InferOutput<typeof CashDividendSchema>

export const CashMergerSchema = v.pipe(
  v.object({
    acquiree_cusip: v.string(),
    acquiree_isin: v.optional(IsinSchema),
    acquiree_symbol: v.string(),
    acquirer_cusip: v.optional(v.string()),
    acquirer_isin: v.optional(IsinSchema),
    acquirer_symbol: v.optional(v.string()),
    currency: v.optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: v.number(),
  }),
  v.description('Cash merger.'),
  v.metadata({
    examples: [
      {
        acquiree_cusip: 'Y2687W108',
        acquiree_symbol: 'GLOP',
        effective_date: '2023-07-17',
        id: '3772bbd7-4ad5-44d4-9cc0-f69156a2f8f5',
        payable_date: '2023-07-17',
        process_date: '2023-07-17',
        rate: 5.37,
      },
    ],
  }),
)

export type CashMergerSchema = v.InferOutput<typeof CashMergerSchema>

export const CorporateActionEventActionSchema = v.pipe(
  v.picklist(['insert', 'update', 'delete']),
  v.description(
    'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
  ),
)

export type CorporateActionEventActionSchema = v.InferOutput<
  typeof CorporateActionEventActionSchema
>

export const EventIdSchema = v.pipe(
  v.pipe(v.string(), v.ulid(), v.regex(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/)),
  v.description(
    'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
  ),
  v.metadata({ examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'] }),
)

export type EventIdSchema = v.InferOutput<typeof EventIdSchema>

export const CorporateActionEventRegionSchema = v.pipe(
  v.picklist(['us', 'non_us']),
  v.description(
    'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
  ),
)

export type CorporateActionEventRegionSchema = v.InferOutput<
  typeof CorporateActionEventRegionSchema
>

export const CorporateActionEventBaseSchema = v.pipe(
  v.object({
    action: CorporateActionEventActionSchema,
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC-3339 timestamp when the streaming service emitted this event.'),
      v.metadata({ examples: ['2026-03-20T12:24:58.807230Z'] }),
    ),
    event_id: EventIdSchema,
    region: CorporateActionEventRegionSchema,
  }),
  v.description(
    "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
  ),
)

export type CorporateActionEventBaseSchema = v.InferOutput<typeof CorporateActionEventBaseSchema>

export const CorporateActionEventCapitalGainsDistributionSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventCapitalGainsDistributionSchema,
      event_type: v.literal('capital_gains_distribution_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventCapitalGainsDistributionSchema = v.InferOutput<
  typeof CorporateActionEventCapitalGainsDistributionSchema
>

export const CorporateActionEventCashDividendSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventCashDividendSchema,
      event_type: v.literal('cash_dividend_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventCashDividendSchema = v.InferOutput<
  typeof CorporateActionEventCashDividendSchema
>

export const CorporateActionEventCashMergerSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventCashMergerSchema,
      event_type: v.literal('cash_merger_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventCashMergerSchema = v.InferOutput<
  typeof CorporateActionEventCashMergerSchema
>

export const CorporateActionEventEquityPartialCallSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventEquityPartialCallSchema,
      event_type: v.literal('equity_partial_call_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventEquityPartialCallSchema = v.InferOutput<
  typeof CorporateActionEventEquityPartialCallSchema
>

export const CorporateActionEventForwardSplitSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventForwardSplitSchema,
      event_type: v.literal('forward_split_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventForwardSplitSchema = v.InferOutput<
  typeof CorporateActionEventForwardSplitSchema
>

export const CorporateActionEventNameChangeSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventNameChangeSchema,
      event_type: v.literal('name_change_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventNameChangeSchema = v.InferOutput<
  typeof CorporateActionEventNameChangeSchema
>

export const CorporateActionEventRedemptionSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventRedemptionSchema,
      event_type: v.literal('redemption_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventRedemptionSchema = v.InferOutput<
  typeof CorporateActionEventRedemptionSchema
>

export const CorporateActionEventReorganizationSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventReorganizationSchema,
      event_type: v.literal('reorganization_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventReorganizationSchema = v.InferOutput<
  typeof CorporateActionEventReorganizationSchema
>

export const CorporateActionEventReverseSplitSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventReverseSplitSchema,
      event_type: v.literal('reverse_split_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventReverseSplitSchema = v.InferOutput<
  typeof CorporateActionEventReverseSplitSchema
>

export const CorporateActionEventRightsDistributionSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventRightsDistributionSchema,
      event_type: v.literal('rights_distribution_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventRightsDistributionSchema = v.InferOutput<
  typeof CorporateActionEventRightsDistributionSchema
>

export const CorporateActionEventSpinOffSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({ ca: CaEventSpinOffSchema, event_type: v.literal('spin_off_corporateaction_event') }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventSpinOffSchema = v.InferOutput<
  typeof CorporateActionEventSpinOffSchema
>

export const CorporateActionEventStockAndCashMergerSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventStockAndCashMergerSchema,
      event_type: v.literal('stock_and_cash_merger_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventStockAndCashMergerSchema = v.InferOutput<
  typeof CorporateActionEventStockAndCashMergerSchema
>

export const CorporateActionEventStockDividendSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventStockDividendSchema,
      event_type: v.literal('stock_dividend_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventStockDividendSchema = v.InferOutput<
  typeof CorporateActionEventStockDividendSchema
>

export const CorporateActionEventStockMergerSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventStockMergerSchema,
      event_type: v.literal('stock_merger_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventStockMergerSchema = v.InferOutput<
  typeof CorporateActionEventStockMergerSchema
>

export const CorporateActionEventUnitSplitSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventUnitSplitSchema,
      event_type: v.literal('unit_split_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventUnitSplitSchema = v.InferOutput<
  typeof CorporateActionEventUnitSplitSchema
>

export const CorporateActionEventWorthlessRemovalSchema = v.pipe(
  v.intersect([
    CorporateActionEventBaseSchema,
    v.object({
      ca: CaEventWorthlessRemovalSchema,
      event_type: v.literal('worthless_removal_corporateaction_event'),
    }),
  ]),
  v.description(
    '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  ),
)

export type CorporateActionEventWorthlessRemovalSchema = v.InferOutput<
  typeof CorporateActionEventWorthlessRemovalSchema
>

export const CorporateActionEventSchema = v.pipe(
  v.union([
    v.intersect([
      CorporateActionEventCapitalGainsDistributionSchema,
      v.object({ event_type: v.literal('capital_gains_distribution_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventCashDividendSchema,
      v.object({ event_type: v.literal('cash_dividend_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventCashMergerSchema,
      v.object({ event_type: v.literal('cash_merger_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventEquityPartialCallSchema,
      v.object({ event_type: v.literal('equity_partial_call_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventForwardSplitSchema,
      v.object({ event_type: v.literal('forward_split_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventNameChangeSchema,
      v.object({ event_type: v.literal('name_change_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventRedemptionSchema,
      v.object({ event_type: v.literal('redemption_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventReorganizationSchema,
      v.object({ event_type: v.literal('reorganization_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventReverseSplitSchema,
      v.object({ event_type: v.literal('reverse_split_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventRightsDistributionSchema,
      v.object({ event_type: v.literal('rights_distribution_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventSpinOffSchema,
      v.object({ event_type: v.literal('spin_off_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventStockAndCashMergerSchema,
      v.object({ event_type: v.literal('stock_and_cash_merger_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventStockDividendSchema,
      v.object({ event_type: v.literal('stock_dividend_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventStockMergerSchema,
      v.object({ event_type: v.literal('stock_merger_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventUnitSplitSchema,
      v.object({ event_type: v.literal('unit_split_corporateaction_event') }),
    ]),
    v.intersect([
      CorporateActionEventWorthlessRemovalSchema,
      v.object({ event_type: v.literal('worthless_removal_corporateaction_event') }),
    ]),
  ]),
  v.description(
    'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
  ),
)

export type CorporateActionEventSchema = v.InferOutput<typeof CorporateActionEventSchema>

export const CorporateActionEventTypeSchema = v.pipe(
  v.picklist([
    'capital_gains_distribution_corporateaction_event',
    'cash_dividend_corporateaction_event',
    'cash_merger_corporateaction_event',
    'equity_partial_call_corporateaction_event',
    'forward_split_corporateaction_event',
    'name_change_corporateaction_event',
    'redemption_corporateaction_event',
    'reorganization_corporateaction_event',
    'reverse_split_corporateaction_event',
    'rights_distribution_corporateaction_event',
    'spin_off_corporateaction_event',
    'stock_and_cash_merger_corporateaction_event',
    'stock_dividend_corporateaction_event',
    'stock_merger_corporateaction_event',
    'unit_split_corporateaction_event',
    'worthless_removal_corporateaction_event',
  ]),
  v.description(
    'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
  ),
)

export type CorporateActionEventTypeSchema = v.InferOutput<typeof CorporateActionEventTypeSchema>

export const ForwardSplitSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    due_bill_redemption_date: v.optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    new_rate: v.number(),
    old_rate: v.number(),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: v.optional(RecordDateSchema),
    symbol: v.string(),
  }),
  v.description('Forward split.'),
  v.metadata({
    examples: [
      {
        cusip: '816851109',
        due_bill_redemption_date: '2023-08-23',
        ex_date: '2023-08-22',
        id: '189bd849-ab9f-4b4d-aaaa-a6d415fd976d',
        new_rate: 2,
        old_rate: 1,
        payable_date: '2023-08-21',
        process_date: '2023-08-22',
        record_date: '2023-08-14',
        symbol: 'SRE',
      },
    ],
  }),
)

export type ForwardSplitSchema = v.InferOutput<typeof ForwardSplitSchema>

export const NameChangeSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    id: CaIdSchema,
    new_cusip: v.string(),
    new_isin: v.optional(IsinSchema),
    new_symbol: v.string(),
    old_cusip: v.string(),
    old_isin: v.optional(IsinSchema),
    old_symbol: v.string(),
    process_date: ProcessDateSchema,
  }),
  v.description('Name change.'),
  v.metadata({
    examples: [
      {
        id: '5a774c35-edec-4532-a812-a56d0bbb623a',
        new_cusip: 'Y9390M103',
        new_symbol: 'VFS',
        old_cusip: 'G11537100',
        old_symbol: 'BSAQ',
        process_date: '2023-08-15',
      },
    ],
  }),
)

export type NameChangeSchema = v.InferOutput<typeof NameChangeSchema>

export const PartialCallSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.optional(v.string()),
    dividend_rate: v.optional(v.number()),
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    lottery_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    lottery_type: v.optional(
      v.pipe(
        v.picklist(['original', 'supplemental']),
        v.description('The type of lottery for the partial call.'),
      ),
    ),
    payable_date: v.optional(PayableDateSchema),
    price: v.optional(v.number()),
    process_date: ProcessDateSchema,
    record_date: v.optional(RecordDateSchema),
    results_publication_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    symbol: v.string(),
  }),
  v.description('Partial call.'),
)

export type PartialCallSchema = v.InferOutput<typeof PartialCallSchema>

export const RedemptionSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: v.number(),
    symbol: v.string(),
  }),
  v.description('Redemption.'),
  v.metadata({
    examples: [
      {
        cusip: '687305102',
        id: '395da031-0e57-4918-a6fb-64a7c713aca4',
        payable_date: '2023-06-13',
        process_date: '2023-06-13',
        rate: 0.141134,
        symbol: 'ORPHY',
      },
    ],
  }),
)

export type RedemptionSchema = v.InferOutput<typeof RedemptionSchema>

export const ReorganizationStockMovementSchema = v.pipe(
  v.object({
    cusip: v.string(),
    isin: v.optional(v.string()),
    new_rate: v.number(),
    source_rate: v.number(),
    symbol: v.string(),
  }),
  v.description('A stock allocation leg in a reorganization.'),
)

export type ReorganizationStockMovementSchema = v.InferOutput<
  typeof ReorganizationStockMovementSchema
>

export const ReorganizationSchema = v.pipe(
  v.object({
    cash_rate: v.optional(v.number()),
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    isin: v.optional(v.string()),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    stock_movements: v.optional(v.array(ReorganizationStockMovementSchema)),
    symbol: v.string(),
  }),
  v.description('Reorganization (cash and/or multiple stock allocations).'),
)

export type ReorganizationSchema = v.InferOutput<typeof ReorganizationSchema>

export const ReverseSplitSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: v.string(),
    new_isin: v.optional(IsinSchema),
    new_rate: v.number(),
    new_symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
        ),
      ),
    ),
    old_cusip: v.string(),
    old_isin: v.optional(IsinSchema),
    old_rate: v.number(),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: v.optional(RecordDateSchema),
    symbol: v.string(),
  }),
  v.description('Reverse split.'),
  v.metadata({
    examples: [
      {
        ex_date: '2023-08-24',
        id: '913de862-c02c-46dc-a89c-fc8779a50d30',
        new_cusip: '60879E200',
        new_rate: 1,
        old_cusip: '60879E101',
        old_rate: 50,
        process_date: '2023-08-24',
        record_date: '2023-08-24',
        symbol: 'MNTS',
      },
    ],
  }),
)

export type ReverseSplitSchema = v.InferOutput<typeof ReverseSplitSchema>

export const RightsDistributionSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    ex_date: ExDateSchema,
    expiration_date: v.optional(ExpirationDateSchema),
    id: CaIdSchema,
    new_cusip: v.string(),
    new_isin: v.optional(IsinSchema),
    new_symbol: v.string(),
    payable_date: PayableDateSchema,
    process_date: ProcessDateSchema,
    rate: v.number(),
    record_date: v.optional(RecordDateSchema),
    source_cusip: v.string(),
    source_isin: v.optional(IsinSchema),
    source_symbol: v.string(),
  }),
  v.description('Rights distribution.'),
  v.metadata({
    examples: [
      {
        ex_date: '2024-04-17',
        expiration_date: '2024-05-14',
        id: '69794cfd-0adc-4e11-9211-9210a9cf8932',
        new_cusip: '454089111',
        new_symbol: 'IFN.RTWI',
        payable_date: '2024-04-19',
        process_date: '2024-04-19',
        rate: 1,
        record_date: '2024-04-18',
        source_cusip: '454089103',
        source_symbol: 'IFN',
      },
    ],
  }),
)

export type RightsDistributionSchema = v.InferOutput<typeof RightsDistributionSchema>

export const SpinOffSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    due_bill_redemption_date: v.optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: v.string(),
    new_isin: v.optional(IsinSchema),
    new_rate: v.number(),
    new_symbol: v.string(),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: v.optional(RecordDateSchema),
    source_cusip: v.string(),
    source_isin: v.optional(IsinSchema),
    source_rate: v.number(),
    source_symbol: v.string(),
  }),
  v.description('Spin-off.'),
  v.metadata({
    examples: [
      {
        ex_date: '2023-08-15',
        id: '82e602f6-35bc-4651-a5dd-f6d88ff37c55',
        new_cusip: '85237B101',
        new_rate: 1,
        new_symbol: 'SRM',
        process_date: '2023-08-15',
        record_date: '2023-08-15',
        source_cusip: '48208F105',
        source_rate: 19.35,
        source_symbol: 'JUPW',
      },
    ],
  }),
)

export type SpinOffSchema = v.InferOutput<typeof SpinOffSchema>

export const StockAndCashMergerSchema = v.pipe(
  v.object({
    acquiree_cusip: v.string(),
    acquiree_isin: v.optional(IsinSchema),
    acquiree_rate: v.number(),
    acquiree_symbol: v.string(),
    acquirer_cusip: v.string(),
    acquirer_isin: v.optional(IsinSchema),
    acquirer_rate: v.number(),
    acquirer_symbol: v.string(),
    cash_rate: v.number(),
    currency: v.optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  }),
  v.description('Stock and cash merger.'),
  v.metadata({
    examples: [
      {
        acquiree_cusip: '561409103',
        acquiree_rate: 1,
        acquiree_symbol: 'MLVF',
        acquirer_cusip: '31931U102',
        acquirer_rate: 0.7733,
        acquirer_symbol: 'FRBA',
        cash_rate: 7.8,
        effective_date: '2023-07-18',
        id: 'e5248356-2c06-42cf-aeb9-1595bd616cdb',
        payable_date: '2023-07-18',
        process_date: '2023-07-18',
      },
    ],
  }),
)

export type StockAndCashMergerSchema = v.InferOutput<typeof StockAndCashMergerSchema>

export const StockDividendSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: v.number(),
    record_date: v.optional(RecordDateSchema),
    symbol: v.string(),
  }),
  v.description('Stock dividend.'),
  v.metadata({
    examples: [
      {
        cusip: '605015106',
        ex_date: '2023-05-19',
        id: '3ae94c30-2d37-473a-bf29-5f7b4ab6d3ca',
        payable_date: '2023-05-05',
        process_date: '2023-05-19',
        rate: 0.05,
        record_date: '2023-05-22',
        symbol: 'MSBC',
      },
    ],
  }),
)

export type StockDividendSchema = v.InferOutput<typeof StockDividendSchema>

export const StockMergerSchema = v.pipe(
  v.object({
    acquiree_cusip: v.string(),
    acquiree_isin: v.optional(IsinSchema),
    acquiree_rate: v.number(),
    acquiree_symbol: v.string(),
    acquirer_cusip: v.string(),
    acquirer_isin: v.optional(IsinSchema),
    acquirer_rate: v.number(),
    acquirer_symbol: v.string(),
    currency: v.optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  }),
  v.description('Stock merger.'),
  v.metadata({
    examples: [
      {
        acquiree_cusip: '53223X107',
        acquiree_rate: 1,
        acquiree_symbol: 'LSI',
        acquirer_cusip: '30225T102',
        acquirer_rate: 0.895,
        acquirer_symbol: 'EXR',
        effective_date: '2023-07-20',
        id: '728f8cb2-a00e-4bc7-ad14-d15fe82bbcff',
        payable_date: '2023-07-20',
        process_date: '2023-07-20',
      },
    ],
  }),
)

export type StockMergerSchema = v.InferOutput<typeof StockMergerSchema>

export const UnitSplitSchema = v.pipe(
  v.object({
    alternate_cusip: v.string(),
    alternate_isin: v.optional(IsinSchema),
    alternate_rate: v.number(),
    alternate_symbol: v.string(),
    currency: v.optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    new_cusip: v.string(),
    new_isin: v.optional(IsinSchema),
    new_rate: v.number(),
    new_symbol: v.string(),
    old_cusip: v.string(),
    old_isin: v.optional(IsinSchema),
    old_rate: v.number(),
    old_symbol: v.string(),
    payable_date: v.optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  }),
  v.description('Unit split.'),
  v.metadata({
    examples: [
      {
        alternate_cusip: 'G5391L110',
        alternate_rate: 0.3333,
        alternate_symbol: 'LVROW',
        effective_date: '2023-03-01',
        id: '3e68e87e-ae95-4d68-91d1-715d52ef143a',
        new_cusip: 'G5391L102',
        new_rate: 1,
        new_symbol: 'LVRO',
        old_cusip: 'G8990L119',
        old_rate: 1,
        old_symbol: 'TPBAU',
        process_date: '2023-03-01',
      },
    ],
  }),
)

export type UnitSplitSchema = v.InferOutput<typeof UnitSplitSchema>

export const WorthlessRemovalSchema = v.pipe(
  v.object({
    currency: v.optional(CurrencySchema),
    cusip: v.string(),
    id: CaIdSchema,
    isin: v.optional(IsinSchema),
    process_date: ProcessDateSchema,
    symbol: v.string(),
  }),
  v.description('Worthless removal.'),
  v.metadata({
    examples: [
      {
        cusip: '078771300',
        id: '106c2149-ee04-4d2e-a943-98dbb4d21a3c',
        process_date: '2024-12-19',
        symbol: 'BLPH',
      },
    ],
  }),
)

export type WorthlessRemovalSchema = v.InferOutput<typeof WorthlessRemovalSchema>

export const CorporateActionsSchema = v.partial(
  v.object({
    capital_gains_distributions: v.array(CapitalGainsDistributionSchema),
    cash_dividends: v.array(CashDividendSchema),
    cash_mergers: v.array(CashMergerSchema),
    forward_splits: v.array(ForwardSplitSchema),
    name_changes: v.array(NameChangeSchema),
    partial_calls: v.array(PartialCallSchema),
    redemptions: v.array(RedemptionSchema),
    reorganizations: v.array(ReorganizationSchema),
    reverse_splits: v.array(ReverseSplitSchema),
    rights_distributions: v.array(RightsDistributionSchema),
    spin_offs: v.array(SpinOffSchema),
    stock_and_cash_mergers: v.array(StockAndCashMergerSchema),
    stock_dividends: v.array(StockDividendSchema),
    stock_mergers: v.array(StockMergerSchema),
    unit_splits: v.array(UnitSplitSchema),
    worthless_removals: v.array(WorthlessRemovalSchema),
  }),
)

export type CorporateActionsSchema = v.InferOutput<typeof CorporateActionsSchema>

export const NextPageTokenSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Pagination token for the next page.'),
)

export type NextPageTokenSchema = v.InferOutput<typeof NextPageTokenSchema>

export const CorporateActionsRespSchema = v.object({
  corporate_actions: CorporateActionsSchema,
  next_page_token: NextPageTokenSchema,
})

export type CorporateActionsRespSchema = v.InferOutput<typeof CorporateActionsRespSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Timestamp in RFC-3339 format with nanosecond precision.'),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const CryptoBarSchema = v.pipe(
  v.object({
    c: v.pipe(v.number(), v.description('Closing price.')),
    h: v.pipe(v.number(), v.description('High price.')),
    l: v.pipe(v.number(), v.description('Low price.')),
    n: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade count in the bar.'),
    ),
    o: v.pipe(v.number(), v.description('Opening price.')),
    t: TimestampSchema,
    v: v.pipe(v.number(), v.description('Bar volume.')),
    vw: v.pipe(v.number(), v.description('Volume weighted average price.')),
  }),
  v.description('OHLC aggregate of all the trades in a given interval.'),
  v.metadata({
    examples: [
      {
        c: 29003,
        h: 29003,
        l: 28999,
        n: 4,
        o: 28999,
        t: '2022-05-27T10:18:00Z',
        v: 0.01,
        vw: 29001,
      },
    ],
  }),
)

export type CryptoBarSchema = v.InferOutput<typeof CryptoBarSchema>

export const CryptoBarsRespSchema = v.object({
  bars: v.record(v.string(), v.array(CryptoBarSchema)),
  next_page_token: NextPageTokenSchema,
})

export type CryptoBarsRespSchema = v.InferOutput<typeof CryptoBarsRespSchema>

export const CryptoHistoricalLocSchema = v.pipe(
  v.picklist(['us', 'us-1', 'us-2', 'eu-1', 'bs-1']),
  v.description('Crypto location from where the historical market data is retrieved.'),
)

export type CryptoHistoricalLocSchema = v.InferOutput<typeof CryptoHistoricalLocSchema>

export const CryptoLatestBarsRespSchema = v.object({ bars: v.record(v.string(), CryptoBarSchema) })

export type CryptoLatestBarsRespSchema = v.InferOutput<typeof CryptoLatestBarsRespSchema>

export const CryptoLatestLocSchema = v.pipe(
  v.picklist(['us', 'us-1', 'us-2', 'eu-1', 'bs-1']),
  v.description('Crypto location from where the latest market data is retrieved.'),
)

export type CryptoLatestLocSchema = v.InferOutput<typeof CryptoLatestLocSchema>

export const CryptoOrderbookEntrySchema = v.pipe(
  v.object({
    p: v.pipe(v.number(), v.description('Price.')),
    s: v.pipe(v.number(), v.description('Size.')),
  }),
  v.description('A single entry in a crypto orderbook.'),
  v.metadata({ examples: [{ p: 20846, s: 0.1902 }] }),
)

export type CryptoOrderbookEntrySchema = v.InferOutput<typeof CryptoOrderbookEntrySchema>

export const CryptoOrderbookSchema = v.pipe(
  v.object({
    a: v.array(CryptoOrderbookEntrySchema),
    b: v.array(CryptoOrderbookEntrySchema),
    t: TimestampSchema,
  }),
  v.description('Snapshot of the orderbook.'),
  v.metadata({
    examples: [
      {
        a: [
          { p: 20902, s: 0.0097 },
          { p: 21444, s: 0 },
        ],
        b: [
          { p: 20846, s: 0.1902 },
          { p: 20350, s: 0 },
        ],
        t: '2022-06-24T08:00:14.137774336Z',
      },
    ],
  }),
)

export type CryptoOrderbookSchema = v.InferOutput<typeof CryptoOrderbookSchema>

export const CryptoLatestOrderbooksRespSchema = v.object({
  orderbooks: v.record(v.string(), CryptoOrderbookSchema),
})

export type CryptoLatestOrderbooksRespSchema = v.InferOutput<
  typeof CryptoLatestOrderbooksRespSchema
>

export const CryptoQuoteSchema = v.pipe(
  v.object({
    ap: v.pipe(v.number(), v.description('Ask price.')),
    as: v.pipe(
      v.number(),
      v.description('Ask size in the base asset (left side of the pair), with no lot multiplier.'),
    ),
    bp: v.pipe(v.number(), v.description('Bid price.')),
    bs: v.pipe(
      v.number(),
      v.description('Bid size in the base asset (left side of the pair), with no lot multiplier.'),
    ),
    t: TimestampSchema,
  }),
  v.description('The best bid and ask information for a given security.'),
  v.metadata({
    examples: [{ ap: 29059, as: 3.252, bp: 29058, bs: 0.3544, t: '2022-05-26T11:47:18.44347136Z' }],
  }),
)

export type CryptoQuoteSchema = v.InferOutput<typeof CryptoQuoteSchema>

export const CryptoLatestQuotesRespSchema = v.object({
  quotes: v.record(v.string(), CryptoQuoteSchema),
})

export type CryptoLatestQuotesRespSchema = v.InferOutput<typeof CryptoLatestQuotesRespSchema>

export const CryptoTakerSideSchema = v.pipe(
  v.picklist(['B', 'S', '-']),
  v.description('Taker side: B for buyer, S for seller, or - when the side is unknown.\n'),
)

export type CryptoTakerSideSchema = v.InferOutput<typeof CryptoTakerSideSchema>

export const CryptoTradeSchema = v.pipe(
  v.object({
    i: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade ID.'),
    ),
    p: v.pipe(v.number(), v.description('Trade price.')),
    s: v.pipe(v.number(), v.description('Trade size.')),
    t: TimestampSchema,
    tks: CryptoTakerSideSchema,
  }),
  v.description('A crypto trade.'),
  v.metadata({
    examples: [{ i: 31455277, p: 29798, s: 0.1209, t: '2022-05-18T12:00:05.225055Z', tks: 'S' }],
  }),
)

export type CryptoTradeSchema = v.InferOutput<typeof CryptoTradeSchema>

export const CryptoLatestTradesRespSchema = v.object({
  trades: v.record(v.string(), CryptoTradeSchema),
})

export type CryptoLatestTradesRespSchema = v.InferOutput<typeof CryptoLatestTradesRespSchema>

export const CryptoQuotesRespSchema = v.object({
  next_page_token: NextPageTokenSchema,
  quotes: v.record(v.string(), v.array(CryptoQuoteSchema)),
})

export type CryptoQuotesRespSchema = v.InferOutput<typeof CryptoQuotesRespSchema>

export const CryptoSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      dailyBar: CryptoBarSchema,
      latestQuote: CryptoQuoteSchema,
      latestTrade: CryptoTradeSchema,
      minuteBar: CryptoBarSchema,
      prevDailyBar: CryptoBarSchema,
    }),
  ),
  v.description(
    'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
  ),
)

export type CryptoSnapshotSchema = v.InferOutput<typeof CryptoSnapshotSchema>

export const CryptoSnapshotsRespSchema = v.object({
  snapshots: v.record(v.string(), CryptoSnapshotSchema),
})

export type CryptoSnapshotsRespSchema = v.InferOutput<typeof CryptoSnapshotsRespSchema>

export const CryptoTradesRespSchema = v.object({
  next_page_token: NextPageTokenSchema,
  trades: v.record(v.string(), v.array(CryptoTradeSchema)),
})

export type CryptoTradesRespSchema = v.InferOutput<typeof CryptoTradesRespSchema>

export const DataQualitySchema = v.pipe(
  v.optional(v.picklist(['complete', 'all']), 'complete'),
  v.description(
    'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
  ),
)

export type DataQualitySchema = v.InferOutput<typeof DataQualitySchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date in RFC-3339.'),
)

export type DateSchema = v.InferOutput<typeof DateSchema>

export const FixedIncomePriceSchema = v.pipe(
  v.object({
    p: v.pipe(v.number(), v.description('Price')),
    t: TimestampSchema,
    ytm: v.optional(v.pipe(v.number(), v.description('Yield to maturity.'))),
    ytw: v.optional(v.pipe(v.number(), v.description('Yield to worst.'))),
  }),
  v.description('The price of the instrument as a percentage of its par value.'),
  v.metadata({ examples: [{ p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 }] }),
)

export type FixedIncomePriceSchema = v.InferOutput<typeof FixedIncomePriceSchema>

export const FixedIncomeLatestPricesRespSchema = v.pipe(
  v.object({ prices: v.record(v.string(), FixedIncomePriceSchema) }),
  v.description('Latest fixed-income prices keyed by ISIN.'),
  v.metadata({
    examples: [
      {
        prices: {
          US912797KJ59: { p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 },
        },
      },
    ],
  }),
)

export type FixedIncomeLatestPricesRespSchema = v.InferOutput<
  typeof FixedIncomeLatestPricesRespSchema
>

export const FixedIncomeQuoteSchema = v.pipe(
  v.object({
    ams: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Best ask minimum trade size in par value.'),
    ),
    ap: v.pipe(v.number(), v.description('Best ask price. 0 means there is no active ask.')),
    as: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Best ask size in par value. 0 means there is no active ask.'),
    ),
    aytm: v.pipe(v.number(), v.description('Best ask yield to maturity.')),
    aytw: v.pipe(v.number(), v.description('Best ask yield to worst.')),
    bms: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Best bid minimum trade size in par value.'),
    ),
    bp: v.pipe(v.number(), v.description('Best bid price. 0 means there is no active bid.')),
    bs: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Best bid size in par value. 0 means there is no active bid.'),
    ),
    bytm: v.pipe(v.number(), v.description('Best bid yield to maturity.')),
    bytw: v.pipe(v.number(), v.description('Best bid yield to worst.')),
    t: TimestampSchema,
  }),
  v.description(
    'The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field.\n',
  ),
  v.metadata({
    examples: [
      {
        ams: 1000,
        ap: 99.91958333,
        as: 1000000,
        aytm: 2.226923,
        aytw: 2.226923,
        bms: 1000,
        bp: 99.81091667,
        bs: 1000000,
        bytm: 5.236154,
        bytw: 5.236154,
        t: '2026-05-21T06:56:01.882466873Z',
      },
    ],
  }),
)

export type FixedIncomeQuoteSchema = v.InferOutput<typeof FixedIncomeQuoteSchema>

export const FixedIncomeLatestQuotesRespSchema = v.pipe(
  v.object({ quotes: v.record(v.string(), FixedIncomeQuoteSchema) }),
  v.description('Latest fixed-income best bid and ask quotes keyed by ISIN.'),
  v.metadata({
    examples: [
      {
        quotes: {
          US912797SX61: {
            ams: 1000,
            ap: 99.91958333,
            as: 1000000,
            aytm: 2.226923,
            aytw: 2.226923,
            bms: 1000,
            bp: 99.81091667,
            bs: 1000000,
            bytm: 5.236154,
            bytw: 5.236154,
            t: '2026-05-21T06:56:01.882466873Z',
          },
        },
      },
    ],
  }),
)

export type FixedIncomeLatestQuotesRespSchema = v.InferOutput<
  typeof FixedIncomeLatestQuotesRespSchema
>

export const MarketTypeSchema = v.pipe(
  v.picklist(['stocks', 'crypto']),
  v.description('Market type (stocks or crypto).'),
)

export type MarketTypeSchema = v.InferOutput<typeof MarketTypeSchema>

export const MostActiveSchema = v.pipe(
  v.object({
    symbol: v.string(),
    trade_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Cumulative trade count for the current trading day.'),
    ),
    volume: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Cumulative volume for the current trading day.'),
    ),
  }),
  v.description('A stock that is most active by either volume or trade count.'),
  v.metadata({ examples: [{ symbol: 'AAPL', trade_count: 639626, volume: 122709184 }] }),
)

export type MostActiveSchema = v.InferOutput<typeof MostActiveSchema>

export const MostActivesRespSchema = v.object({
  last_updated: v.pipe(
    v.string(),
    v.description(
      'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
    ),
  ),
  most_actives: v.pipe(
    v.array(MostActiveSchema),
    v.description('List of top N most active symbols.'),
  ),
})

export type MostActivesRespSchema = v.InferOutput<typeof MostActivesRespSchema>

export const MoverSchema = v.pipe(
  v.object({
    change: v.pipe(v.number(), v.description('Difference in change for the day.')),
    percent_change: v.pipe(v.number(), v.description('Percentage difference change for the day.')),
    price: v.pipe(v.number(), v.description('Current price of market moving asset.')),
    symbol: v.pipe(v.string(), v.description('Symbol of market moving asset.')),
  }),
  v.description('A symbol whose price moved significantly.'),
  v.metadata({ examples: [{ change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' }] }),
)

export type MoverSchema = v.InferOutput<typeof MoverSchema>

export const MoversRespSchema = v.pipe(
  v.object({
    gainers: v.pipe(v.array(MoverSchema), v.description('List of top N gainers.')),
    last_updated: v.pipe(
      v.string(),
      v.description(
        'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
      ),
    ),
    losers: v.pipe(v.array(MoverSchema), v.description('List of top N losers.')),
    market_type: MarketTypeSchema,
  }),
  v.description('Contains list of market movers.'),
)

export type MoversRespSchema = v.InferOutput<typeof MoversRespSchema>

export const NewsImageSchema = v.pipe(
  v.object({
    size: v.pipe(
      v.picklist(['thumb', 'small', 'large']),
      v.description('Possible values for size are thumb, small and large.'),
      v.metadata({ examples: ['thumb'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1)),
      v.description('URL to image from news article.'),
    ),
  }),
  v.description(
    'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
  ),
)

export type NewsImageSchema = v.InferOutput<typeof NewsImageSchema>

export const NewsSchema = v.pipe(
  v.object({
    author: v.pipe(v.string(), v.description('Original author of news article (may be empty).')),
    content: v.pipe(
      v.string(),
      v.description('Content of the news article (might contain HTML, may be empty).'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date article was created (RFC-3339).'),
    ),
    headline: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Headline or title of the article.'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('News article ID.'),
    ),
    images: v.pipe(
      v.pipe(
        v.array(NewsImageSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of images (URLs) related to given article (may be empty).'),
    ),
    source: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Source from which the news originated.'),
    ),
    summary: v.pipe(
      v.string(),
      v.description(
        'Summary text for the article (may be first sentence of content or may be empty).',
      ),
    ),
    symbols: v.pipe(v.array(v.string()), v.description('List of related or mentioned symbols.')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date article was updated (RFC-3339).'),
    ),
    url: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('URL of article (if applicable).'),
      ),
    ),
  }),
  v.description('Model representing a news article.'),
)

export type NewsSchema = v.InferOutput<typeof NewsSchema>

export const NewsRespSchema = v.object({
  news: v.array(NewsSchema),
  next_page_token: NextPageTokenSchema,
})

export type NewsRespSchema = v.InferOutput<typeof NewsRespSchema>

export const OptionBarSchema = v.pipe(
  v.object({
    c: v.pipe(v.number(), v.description('Closing price.')),
    h: v.pipe(v.number(), v.description('High price.')),
    l: v.pipe(v.number(), v.description('Low price.')),
    n: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade count in the bar.'),
    ),
    o: v.pipe(v.number(), v.description('Opening price.')),
    t: TimestampSchema,
    v: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Bar volume.'),
    ),
    vw: v.pipe(v.number(), v.description('Volume weighted average price.')),
  }),
  v.description('OHLC aggregate of all the trades in a given interval.'),
  v.metadata({
    examples: [
      {
        c: 0.23,
        h: 0.28,
        l: 0.23,
        n: 26,
        o: 0.28,
        t: '2024-01-18T05:00:00Z',
        v: 224,
        vw: 0.245045,
      },
    ],
  }),
)

export type OptionBarSchema = v.InferOutput<typeof OptionBarSchema>

export const OptionBarsRespSchema = v.object({
  bars: v.record(v.string(), v.array(OptionBarSchema)),
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
})

export type OptionBarsRespSchema = v.InferOutput<typeof OptionBarsRespSchema>

export const OptionConditionsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({
    examples: [
      {
        a: 'SLAN - Single Leg Auction Non ISO',
        e: 'SLFT - Single Leg Floor Trade',
        g: 'MLAT - Multi Leg Auction',
      },
    ],
  }),
)

export type OptionConditionsSchema = v.InferOutput<typeof OptionConditionsSchema>

export const OptionExchangesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ examples: [{ A: 'NYSE American Options', Q: 'Nasdaq Options' }] }),
)

export type OptionExchangesSchema = v.InferOutput<typeof OptionExchangesSchema>

export const OptionFeedSchema = v.optional(v.picklist(['opra', 'indicative']), 'opra')

export type OptionFeedSchema = v.InferOutput<typeof OptionFeedSchema>

export const OptionGreeksSchema = v.pipe(
  v.object({
    delta: v.number(),
    gamma: v.number(),
    rho: v.number(),
    theta: v.number(),
    vega: v.number(),
  }),
  v.description('The greeks for the contract calculated using the Black-Scholes model.'),
)

export type OptionGreeksSchema = v.InferOutput<typeof OptionGreeksSchema>

export const OptionQuoteSchema = v.pipe(
  v.object({
    ap: v.pipe(v.number(), v.description('Ask price.')),
    as: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Ask size.'),
    ),
    ax: v.pipe(v.string(), v.description('Ask exchange.')),
    bp: v.pipe(v.number(), v.description('Bid price.')),
    bs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Bid size.'),
    ),
    bx: v.pipe(v.string(), v.description('Bid exchange.')),
    c: v.pipe(v.string(), v.description('Quote condition.')),
    t: TimestampSchema,
  }),
  v.description('The best bid and ask information for a given option.\n'),
  v.metadata({
    examples: [
      {
        ap: 0.16,
        as: 669,
        ax: 'w',
        bp: 0.15,
        bs: 164,
        bx: 'W',
        c: 'A',
        t: '2024-02-28T15:30:28.046330624Z',
      },
    ],
  }),
)

export type OptionQuoteSchema = v.InferOutput<typeof OptionQuoteSchema>

export const OptionLatestQuotesRespSchema = v.object({
  quotes: v.record(v.string(), OptionQuoteSchema),
})

export type OptionLatestQuotesRespSchema = v.InferOutput<typeof OptionLatestQuotesRespSchema>

export const OptionTradeSchema = v.pipe(
  v.object({
    c: v.pipe(v.string(), v.description('Trade condition.')),
    p: v.pipe(v.number(), v.description('Trade price.')),
    s: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Trade size.'),
    ),
    t: TimestampSchema,
    x: v.string(),
  }),
  v.description('An option trade.'),
  v.metadata({ examples: [{ c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' }] }),
)

export type OptionTradeSchema = v.InferOutput<typeof OptionTradeSchema>

export const OptionLatestTradesRespSchema = v.object({
  trades: v.record(v.string(), OptionTradeSchema),
})

export type OptionLatestTradesRespSchema = v.InferOutput<typeof OptionLatestTradesRespSchema>

export const OptionSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      dailyBar: OptionBarSchema,
      greeks: OptionGreeksSchema,
      impliedVolatility: v.pipe(
        v.number(),
        v.description('Implied volatility calculated using the Black-Scholes model.'),
      ),
      latestQuote: OptionQuoteSchema,
      latestTrade: OptionTradeSchema,
      minuteBar: OptionBarSchema,
      prevDailyBar: OptionBarSchema,
    }),
  ),
  v.description('A snapshot provides the latest trade and latest quote.'),
)

export type OptionSnapshotSchema = v.InferOutput<typeof OptionSnapshotSchema>

export const OptionSnapshotsRespSchema = v.object({
  next_page_token: NextPageTokenSchema,
  snapshots: v.record(v.string(), OptionSnapshotSchema),
})

export type OptionSnapshotsRespSchema = v.InferOutput<typeof OptionSnapshotsRespSchema>

export const OptionTradesRespSchema = v.object({
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  trades: v.record(v.string(), v.array(OptionTradeSchema)),
})

export type OptionTradesRespSchema = v.InferOutput<typeof OptionTradesRespSchema>

export const RegionSchema = v.pipe(
  v.optional(v.picklist(['us', 'non_us', 'all']), 'us'),
  v.description(
    'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
  ),
)

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const SortSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('Sort data in ascending or descending order.'),
)

export type SortSchema = v.InferOutput<typeof SortSchema>

export const StockAdjustmentSchema = v.pipe(
  v.picklist(['raw', 'split', 'dividend', 'spin-off', 'all']),
  v.description('One adjustment applied to historical stock bars.'),
)

export type StockAdjustmentSchema = v.InferOutput<typeof StockAdjustmentSchema>

export const StockAuctionSchema = v.pipe(
  v.object({
    c: v.pipe(
      v.string(),
      v.description(
        'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
      ),
    ),
    p: v.pipe(v.number(), v.description('Auction price.')),
    s: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Auction trade size.'),
      ),
    ),
    t: TimestampSchema,
    x: v.pipe(
      v.string(),
      v.description('Exchange code. See `v2/stocks/meta/exchanges` for more details.'),
    ),
  }),
  v.description('An auction\n'),
  v.metadata({ examples: [{ c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' }] }),
)

export type StockAuctionSchema = v.InferOutput<typeof StockAuctionSchema>

export const StockAuctionFeedSchema = v.optional(v.string(), 'sip')

export type StockAuctionFeedSchema = v.InferOutput<typeof StockAuctionFeedSchema>

export const StockDailyAuctionsSchema = v.pipe(
  v.object({
    c: v.pipe(
      v.array(StockAuctionSchema),
      v.description(
        'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
      ),
    ),
    d: DateSchema,
    o: v.pipe(v.array(StockAuctionSchema), v.description('Opening auctions.')),
  }),
  v.description('Opening and closing auction prices for a given day.\n'),
)

export type StockDailyAuctionsSchema = v.InferOutput<typeof StockDailyAuctionsSchema>

export const StockAuctionsRespSchema = v.object({
  auctions: v.record(v.string(), v.array(StockDailyAuctionsSchema)),
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
})

export type StockAuctionsRespSchema = v.InferOutput<typeof StockAuctionsRespSchema>

export const StockAuctionsRespSingleSchema = v.object({
  auctions: v.array(StockDailyAuctionsSchema),
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  symbol: v.string(),
})

export type StockAuctionsRespSingleSchema = v.InferOutput<typeof StockAuctionsRespSingleSchema>

export const StockBarSchema = v.pipe(
  v.object({
    c: v.pipe(v.number(), v.description('Closing price.')),
    h: v.pipe(v.number(), v.description('High price.')),
    l: v.pipe(v.number(), v.description('Low price.')),
    n: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Trade count in the bar.'),
    ),
    o: v.pipe(v.number(), v.description('Opening price.')),
    t: TimestampSchema,
    v: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Bar volume.'),
    ),
    vw: v.pipe(v.number(), v.description('Volume weighted average price.')),
  }),
  v.description('OHLC aggregate of all the trades in a given interval.\n'),
  v.metadata({
    examples: [
      {
        c: 178.08,
        h: 178.34,
        l: 177.76,
        n: 1727,
        o: 178.26,
        t: '2022-01-03T09:00:00Z',
        v: 60937,
        vw: 177.954244,
      },
    ],
  }),
)

export type StockBarSchema = v.InferOutput<typeof StockBarSchema>

export const StockBarsRespSchema = v.object({
  bars: v.record(v.string(), v.array(StockBarSchema)),
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
})

export type StockBarsRespSchema = v.InferOutput<typeof StockBarsRespSchema>

export const StockBarsRespSingleSchema = v.object({
  bars: v.array(StockBarSchema),
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  symbol: v.string(),
})

export type StockBarsRespSingleSchema = v.InferOutput<typeof StockBarsRespSingleSchema>

export const StockConditionsSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ examples: [{ '@': 'Regular Sale', A: 'Acquisition', B: 'Bunched Trade' }] }),
)

export type StockConditionsSchema = v.InferOutput<typeof StockConditionsSchema>

export const StockExchangesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.metadata({ examples: [{ N: 'New York Stock Exchange', V: 'IEX' }] }),
)

export type StockExchangesSchema = v.InferOutput<typeof StockExchangesSchema>

export const StockHistoricalFeedSchema = v.optional(
  v.picklist(['iex', 'otc', 'sip', 'boats']),
  'sip',
)

export type StockHistoricalFeedSchema = v.InferOutput<typeof StockHistoricalFeedSchema>

export const StockLatestBarsRespSchema = v.object({
  bars: v.record(v.string(), StockBarSchema),
  currency: v.optional(v.string()),
})

export type StockLatestBarsRespSchema = v.InferOutput<typeof StockLatestBarsRespSchema>

export const StockLatestBarsRespSingleSchema = v.object({
  bar: StockBarSchema,
  currency: v.optional(v.string()),
  symbol: v.string(),
})

export type StockLatestBarsRespSingleSchema = v.InferOutput<typeof StockLatestBarsRespSingleSchema>

export const StockLatestFeedSchema = v.picklist([
  'delayed_sip',
  'iex',
  'otc',
  'sip',
  'boats',
  'overnight',
])

export type StockLatestFeedSchema = v.InferOutput<typeof StockLatestFeedSchema>

export const StockTapeSchema = v.pipe(
  v.picklist(['A', 'B', 'C', 'N', 'O']),
  v.description(
    '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
  ),
)

export type StockTapeSchema = v.InferOutput<typeof StockTapeSchema>

export const StockQuoteSchema = v.pipe(
  v.object({
    ap: v.pipe(v.number(), v.description('Ask price. 0 means the security has no active ask.')),
    as: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Ask size in shares (round lots prior to November 3, 2025).'),
    ),
    ax: v.pipe(
      v.string(),
      v.description('Ask exchange. See `v2/stocks/meta/exchanges` for more details.'),
    ),
    bp: v.pipe(v.number(), v.description('Bid price. 0 means the security has no active bid.')),
    bs: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Bid size in shares (round lots prior to November 3, 2025).'),
    ),
    bx: v.pipe(
      v.string(),
      v.description('Bid exchange. See `v2/stocks/meta/exchanges` for more details.'),
    ),
    c: v.pipe(
      v.array(v.string()),
      v.description(
        'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
      ),
    ),
    t: TimestampSchema,
    z: StockTapeSchema,
  }),
  v.description('The best bid and ask information for a given security.'),
  v.metadata({
    examples: [
      {
        ap: 387.7,
        as: 1,
        ax: 'C',
        bp: 387.67,
        bs: 1,
        bx: 'N',
        c: ['R'],
        t: '2021-02-06T13:35:08.946977536Z',
        z: 'C',
      },
    ],
  }),
)

export type StockQuoteSchema = v.InferOutput<typeof StockQuoteSchema>

export const StockLatestQuotesRespSchema = v.object({
  currency: v.optional(v.string()),
  quotes: v.record(v.string(), StockQuoteSchema),
})

export type StockLatestQuotesRespSchema = v.InferOutput<typeof StockLatestQuotesRespSchema>

export const StockLatestQuotesRespSingleSchema = v.object({
  currency: v.optional(v.string()),
  quote: StockQuoteSchema,
  symbol: v.string(),
})

export type StockLatestQuotesRespSingleSchema = v.InferOutput<
  typeof StockLatestQuotesRespSingleSchema
>

export const StockTradeUpdateSchema = v.pipe(
  v.picklist(['canceled', 'incorrect', 'corrected']),
  v.description(
    "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
  ),
)

export type StockTradeUpdateSchema = v.InferOutput<typeof StockTradeUpdateSchema>

export const StockTradeSchema = v.pipe(
  v.object({
    c: v.pipe(
      v.array(v.string()),
      v.description('Condition flags. See `v2/stocks/meta/conditions/trade` for more details.'),
    ),
    i: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      v.description('Trade ID sent by the exchange.'),
    ),
    p: v.pipe(v.number(), v.description('Trade price.')),
    s: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Trade size.'),
    ),
    t: TimestampSchema,
    u: v.optional(StockTradeUpdateSchema),
    x: v.pipe(
      v.string(),
      v.description('Exchange code. See `v2/stocks/meta/exchanges` for more details.'),
    ),
    z: StockTapeSchema,
  }),
  v.description('A stock trade.'),
  v.metadata({
    examples: [
      {
        c: ['@', 'T'],
        i: 1,
        p: 178.26,
        s: 246,
        t: '2022-01-03T09:00:00.086175744Z',
        x: 'P',
        z: 'C',
      },
    ],
  }),
)

export type StockTradeSchema = v.InferOutput<typeof StockTradeSchema>

export const StockLatestTradesRespSchema = v.object({
  currency: v.optional(v.string()),
  trades: v.record(v.string(), StockTradeSchema),
})

export type StockLatestTradesRespSchema = v.InferOutput<typeof StockLatestTradesRespSchema>

export const StockLatestTradesRespSingleSchema = v.object({
  currency: v.optional(v.string()),
  symbol: v.string(),
  trade: StockTradeSchema,
})

export type StockLatestTradesRespSingleSchema = v.InferOutput<
  typeof StockLatestTradesRespSingleSchema
>

export const StockQuotesRespSchema = v.object({
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  quotes: v.record(v.string(), v.array(StockQuoteSchema)),
})

export type StockQuotesRespSchema = v.InferOutput<typeof StockQuotesRespSchema>

export const StockQuotesRespSingleSchema = v.object({
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  quotes: v.array(StockQuoteSchema),
  symbol: v.string(),
})

export type StockQuotesRespSingleSchema = v.InferOutput<typeof StockQuotesRespSingleSchema>

export const StockSnapshotSchema = v.pipe(
  v.partial(
    v.object({
      dailyBar: StockBarSchema,
      latestQuote: StockQuoteSchema,
      latestTrade: StockTradeSchema,
      minuteBar: StockBarSchema,
      prevDailyBar: StockBarSchema,
    }),
  ),
  v.description(
    'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
  ),
)

export type StockSnapshotSchema = v.InferOutput<typeof StockSnapshotSchema>

export const StockSnapshotsRespSchema = v.record(v.string(), StockSnapshotSchema)

export type StockSnapshotsRespSchema = v.InferOutput<typeof StockSnapshotsRespSchema>

export const StockSnapshotsRespSingleSchema = v.intersect([
  StockSnapshotSchema,
  v.partial(v.object({ currency: v.string(), symbol: v.string() })),
])

export type StockSnapshotsRespSingleSchema = v.InferOutput<typeof StockSnapshotsRespSingleSchema>

export const StockTradesRespSchema = v.object({
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  trades: v.record(v.string(), v.array(StockTradeSchema)),
})

export type StockTradesRespSchema = v.InferOutput<typeof StockTradesRespSchema>

export const StockTradesRespSingleSchema = v.object({
  currency: v.optional(v.string()),
  next_page_token: NextPageTokenSchema,
  symbol: v.string(),
  trades: v.array(StockTradeSchema),
})

export type StockTradesRespSingleSchema = v.InferOutput<typeof StockTradesRespSingleSchema>

export const StockV3BarSchema = v.pipe(
  v.object({
    c: v.pipe(
      v.string(),
      v.description('Price of the last trade in the bar, in the native quotation currency.'),
    ),
    h: v.pipe(
      v.string(),
      v.description('Highest trade price in the bar, in the native quotation currency.'),
    ),
    l: v.pipe(
      v.string(),
      v.description('Lowest trade price in the bar, in the native quotation currency.'),
    ),
    n: v.pipe(v.string(), v.description('Number of trades in the bar.')),
    o: v.pipe(
      v.string(),
      v.description('Price of the first trade in the bar, in the native quotation currency.'),
    ),
    t: TimestampSchema,
    v: v.pipe(v.string(), v.description('Number of shares traded in the bar.')),
    vw: v.pipe(
      v.string(),
      v.description(
        'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
      ),
    ),
  }),
  v.description(
    'OHLC aggregate of trades in an interval.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nBars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  ),
  v.metadata({
    examples: [
      {
        c: '57.88',
        h: '60.08',
        l: '57.88',
        n: '14950',
        o: '59.92',
        t: '2026-09-22T22:00:00Z',
        v: '2540940',
        vw: '58.365',
      },
    ],
  }),
)

export type StockV3BarSchema = v.InferOutput<typeof StockV3BarSchema>

export const StockV3BarsRespSchema = v.object({
  bars: v.pipe(
    v.record(v.string(), v.array(StockV3BarSchema)),
    v.description('Bars keyed by symbol (`TICKER:MIC`).'),
  ),
  next_page_token: NextPageTokenSchema,
})

export type StockV3BarsRespSchema = v.InferOutput<typeof StockV3BarsRespSchema>

export const StockV3HistoricalFeedSchema = v.picklist(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'])

export type StockV3HistoricalFeedSchema = v.InferOutput<typeof StockV3HistoricalFeedSchema>

export const StockV3LatestBarsRespSchema = v.object({
  bars: v.pipe(
    v.record(v.string(), StockV3BarSchema),
    v.description('The latest minute bars keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3LatestBarsRespSchema = v.InferOutput<typeof StockV3LatestBarsRespSchema>

export const StockV3LatestFeedSchema = v.picklist(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'])

export type StockV3LatestFeedSchema = v.InferOutput<typeof StockV3LatestFeedSchema>

export const StockV3QuoteSchema = v.pipe(
  v.object({
    ap: v.pipe(v.string(), v.description('Best ask price, in the native quotation currency.')),
    as: v.pipe(v.string(), v.description('Number of shares available at the best ask price.')),
    bp: v.pipe(v.string(), v.description('Best bid price, in the native quotation currency.')),
    bs: v.pipe(v.string(), v.description('Number of shares available at the best bid price.')),
    t: TimestampSchema,
  }),
  v.description('The best bid and offer (BBO) for the symbol.\n'),
  v.metadata({
    examples: [
      { ap: '57.84', as: '260', bp: '57.82', bs: '520', t: '2026-09-24T13:30:00.041325568Z' },
    ],
  }),
)

export type StockV3QuoteSchema = v.InferOutput<typeof StockV3QuoteSchema>

export const StockV3LatestQuotesRespSchema = v.object({
  quotes: v.pipe(
    v.record(v.string(), StockV3QuoteSchema),
    v.description('The latest quotes keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3LatestQuotesRespSchema = v.InferOutput<typeof StockV3LatestQuotesRespSchema>

export const StockV3TradeSchema = v.pipe(
  v.object({
    i: v.optional(
      v.pipe(v.string(), v.description('Trade ID. Omitted when the venue does not publish one.')),
    ),
    m: v.pipe(
      v.string(),
      v.description(
        'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
      ),
    ),
    p: v.pipe(v.string(), v.description('Trade price, in the native quotation currency.')),
    s: v.pipe(v.string(), v.description('Number of shares traded.')),
    t: TimestampSchema,
  }),
  v.description(
    'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  ),
  v.metadata({
    examples: [
      { i: '1', m: 'XETR', p: '57.84', s: '120', t: '2026-09-24T13:30:00.086175744Z' },
      { m: 'CEUX', p: '57.84', s: '45', t: '2026-09-24T13:30:01.244839680Z' },
    ],
  }),
)

export type StockV3TradeSchema = v.InferOutput<typeof StockV3TradeSchema>

export const StockV3LatestTradesRespSchema = v.object({
  trades: v.pipe(
    v.record(v.string(), StockV3TradeSchema),
    v.description('The latest trades keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3LatestTradesRespSchema = v.InferOutput<typeof StockV3LatestTradesRespSchema>

export const StockV3QuotesRespSchema = v.object({
  next_page_token: NextPageTokenSchema,
  quotes: v.pipe(
    v.record(v.string(), v.array(StockV3QuoteSchema)),
    v.description('Quotes keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3QuotesRespSchema = v.InferOutput<typeof StockV3QuotesRespSchema>

export const StockV3SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      daily_bar: StockV3BarSchema,
      latest_quote: StockV3QuoteSchema,
      latest_trade: StockV3TradeSchema,
      minute_bar: StockV3BarSchema,
      prev_daily_bar: StockV3BarSchema,
    }),
  ),
  v.description(
    'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  ),
)

export type StockV3SnapshotSchema = v.InferOutput<typeof StockV3SnapshotSchema>

export const StockV3SnapshotsRespSchema = v.object({
  snapshots: v.pipe(
    v.record(v.string(), StockV3SnapshotSchema),
    v.description('Snapshots keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3SnapshotsRespSchema = v.InferOutput<typeof StockV3SnapshotsRespSchema>

export const StockV3TradesRespSchema = v.object({
  next_page_token: NextPageTokenSchema,
  trades: v.pipe(
    v.record(v.string(), v.array(StockV3TradeSchema)),
    v.description('Trades keyed by symbol (`TICKER:MIC`).'),
  ),
})

export type StockV3TradesRespSchema = v.InferOutput<typeof StockV3TradesRespSchema>
