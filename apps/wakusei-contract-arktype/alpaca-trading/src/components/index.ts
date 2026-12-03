import { type } from 'arktype'

export const CommonNTAActivityV2Schema = type({
  'group_id?': type('string.uuid').describe(
    'Optional group ID which can help grouping together related activities',
  ),
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date when the activity was booked'),
}).describe('Shared fields for non-trade (NTA) activity records.')

export type CommonNTAActivityV2Schema = typeof CommonNTAActivityV2Schema.infer

export const CommonAcatActivityV2Schema = type({
  external_id: type('string').describe('The ID that DTCC assigned to this transfer'),
  'hold_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Hold date when the transfers settle'),
  request_id: type('string.uuid').describe('The ID for original ACATS request'),
})

export type CommonAcatActivityV2Schema = typeof CommonAcatActivityV2Schema.infer

export const AcatcActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(CommonAcatActivityV2Schema)
  .describe('Automated customer account transfer service (cash)')

export type AcatcActivityV2Schema = typeof AcatcActivityV2Schema.infer

export const AcatsActivityV2Schema = type(
  type(CommonNTAActivityV2Schema).and(CommonAcatActivityV2Schema),
)
  .and(
    type({
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Automated customer account transfer service (stock)')

export type AcatsActivityV2Schema = typeof AcatsActivityV2Schema.infer

export const AccountStatusSchema = type(
  "'INACTIVE' | 'PAPER_ONLY' | 'ONBOARDING' | 'SUBMISSION_FAILED' | 'SUBMITTED' | 'ACCOUNT_UPDATED' | 'APPROVAL_PENDING' | 'ACTIVE' | 'REJECTED' | 'ACCOUNT_CLOSED' | 'APPROVED' | 'ACCOUNT_CLOSED_PENDING' | 'ACTION_REQUIRED' | 'LIMITED'",
).describe(
  'An enum representing the various possible account status values.\n\nMost likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.\n\n- ONBOARDING\n  The account is onboarding.\n- SUBMISSION_FAILED\n  The account application submission failed for some reason.\n- SUBMITTED\n  The account application has been submitted for review.\n- ACCOUNT_UPDATED\n  The account information is being updated.\n- APPROVAL_PENDING\n  The final account approval is pending.\n- ACTIVE\n  The account is active for trading.\n- REJECTED\n  The account application has been rejected.',
)

export type AccountStatusSchema = typeof AccountStatusSchema.infer

export const AccountSchema = type({
  'account_blocked?': type('boolean').describe(
    'If true, the account activity by user is prohibited.',
  ),
  'account_number?': type('string | null').describe('Account number.'),
  'accrued_fees?': type('string').describe('The fees collected.'),
  'balance_asof?': type('string').describe('The date of the snapshot for `last_*` fields'),
  'buying_power?': type('string').describe(
    'Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash',
  ),
  'cash?': type('string').describe('Cash Balance\n'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp this account was created at\n'),
  'crypto_status?': AccountStatusSchema,
  'currency?': type('string').describe('USD\n'),
  'equity?': type('string').describe('Cash + long_market_value + short_market_value'),
  id: type('string.uuid').describe('Account Id.\n'),
  'initial_margin?': type('string').describe(
    'Reg T initial margin requirement (continuously updated value)',
  ),
  'intraday_adjustments?': type('string').describe(
    'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
  ),
  'last_equity?': type('string').describe('Equity as of previous trading day at 16:00:00 ET'),
  'last_maintenance_margin?': type('string').describe(
    'Your maintenance margin requirement on the previous trading day',
  ),
  'long_market_value?': type('string').describe(
    'Real-time MtM value of all long positions held in the account\n',
  ),
  'maintenance_margin?': type('string').describe(
    'Maintenance margin requirement (continuously updated value)',
  ),
  'multiplier?': type('string').describe(
    'Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned.',
  ),
  'non_marginable_buying_power?': type('string').describe(
    'Current available non-margin dollar buying power',
  ),
  'options_approved_level?': type('0 | 1 | 2 | 3').describe(
    'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
  ),
  'options_buying_power?': type('string').describe('Your buying power for options trading\n'),
  'options_trading_level?': type('0 | 1 | 2 | 3').describe(
    'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
  ),
  'pending_reg_taf_fees?': type('string').describe('Pending regulatory fees for the account.\n'),
  'pending_transfer_in?': type('string').describe('Cash pending transfer in.'),
  'pending_transfer_out?': type('string').describe('Cash pending transfer out.'),
  'portfolio_value?': type('string').describe(
    'Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.)',
  ),
  'regt_buying_power?': type('string').describe(
    'Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)\n',
  ),
  'short_market_value?': type('string').describe(
    'Real-time MtM value of all short positions held in the account',
  ),
  'shorting_enabled?': type('boolean').describe(
    'Flag to denote whether or not the account is permitted to short',
  ),
  'sma?': type('string').describe(
    'Value of special memorandum account (will be used at a later date to provide additional buying_power)',
  ),
  status: AccountStatusSchema,
  'trade_suspended_by_user?': type('boolean').describe(
    'User setting. If true, the account is not allowed to place orders.',
  ),
  'trading_blocked?': type('boolean').describe(
    'If true, the account is not allowed to place orders.\n',
  ),
  'transfers_blocked?': type('boolean').describe(
    'If true, the account is not allowed to request money transfers.',
  ),
}).describe(
  "The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only.\n",
)

export type AccountSchema = typeof AccountSchema.infer

export const AccountConfigurationsSchema = type({
  'disable_overnight_trading?': type('boolean').describe('If true, overnight trading is disabled.'),
  'fractional_trading?': type('boolean').describe(
    'If true, account is able to participate in fractional trading',
  ),
  'max_margin_multiplier?': type('string').describe(
    'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
  ),
  'max_options_trading_level?': type('0 | 1 | 2 | 3').describe(
    'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
  ),
  'no_shorting?': type('boolean').describe('If true, account becomes long-only mode.'),
  'ptp_no_exception_entry?': type('boolean').describe(
    'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
  ),
  'suspend_trade?': type('boolean').describe('If true, new orders are blocked.'),
  'trade_confirm_email?': type("'all' | 'none'").describe(
    'all or none. If none, emails for order fills are not sent.',
  ),
}).describe(
  'The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs.',
)

export type AccountConfigurationsSchema = typeof AccountConfigurationsSchema.infer

export const ActivityEventV2AssetSchema = type({
  'cusip?': type('string').describe(
    'CUSIP. Only present for US assets when permitted by licensing.',
  ),
  'id?': type('string.uuid').describe(
    'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
  ),
  'isin?': type('string').describe(
    'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
  ),
  'symbol?': type('string').describe('Symbol. For options, the contract symbol.'),
}).describe(
  'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
)

export type ActivityEventV2AssetSchema = typeof ActivityEventV2AssetSchema.infer

export const ActivityEventV2CommonFieldsSchema = type({
  'activity_subtype?': type('string').describe('Sub category for activity type, if any'),
  activity_type: type('string').describe(
    'The type of the activity, which can be trade or any of the non trade activities',
  ),
  'asset?': ActivityEventV2AssetSchema,
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of event'),
  currency: type('string').describe('Currency code in ISO format'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'Lexically sortable, monotonically increasing character string',
  ),
  executed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Execution time for the activity event'),
  'net_amount?': type('string').describe(
    'The net amount of money (positive or negative) associated with the activity',
  ),
  'previous_id?': type('string.uuid').describe(
    'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
  ),
  'price?': type('string').describe('The price of the security involved with the activity'),
  'qty?': type('string').describe('The quantity of the security involved with the activity'),
  ref_id: type('string.uuid').describe(
    'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
  ),
  settle_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Date when the activity settled'),
  status: type('string').describe('Status of the activity'),
  'swap_fee_bps?': type('string').describe(
    'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
  ),
  'swap_rate?': type('string').describe(
    'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
  ),
}).describe('Represents the common fields for all Activity V2 Events')

export type ActivityEventV2CommonFieldsSchema = typeof ActivityEventV2CommonFieldsSchema.infer

export const ActivityV2DetailTRDSchema = type({
  asset_id: type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  'client_order_id?': type('string').describe('Order ID provided by the customer'),
  'commission?': type('string').describe('Commission to collect from the account holder'),
  cum_qty: type('string').describe('Total filled quantity on the order'),
  'cusip?': type('string').describe('CUSIP of the security involved with the activity'),
  execution_type: type("'fill' | 'partial_fill' | 'trade_correct' | 'trade_bust'").describe(
    'The execution type',
  ),
  leaves_qty: type('string').describe(
    'Unfilled quantity on the order, when order is filled value could be 0',
  ),
  order_id: type('string.uuid').describe('Order ID generated by Alpaca'),
  order_status: type('string').describe('Identifies the current status of the order'),
  'settlement_currency?': type('string').describe(
    'Settlement currency of the order. Omitted when the order has none.',
  ),
  side: type("'buy' | 'sell'").describe('Represents what side of the transaction an order was on'),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
}).describe('Activity details for a fill or partial_fill event')

export type ActivityV2DetailTRDSchema = typeof ActivityV2DetailTRDSchema.infer

export const CommonCaActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  type({
    'ca_id?': type('string.uuid').describe('The unique identifier for this corporate action'),
    position_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The position_date for this corporate action'),
    'reorg_id?': type('string').describe(
      'The reorg identifier, if present in the source corporate action definition',
    ),
  }),
)

export type CommonCaActivityV2Schema = typeof CommonCaActivityV2Schema.infer

export const DIVSPDActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cash_payout: type('string').describe('Total cash amount paid'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'due_bill_off_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills stop applying for this event'),
      'due_bill_on_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills begin to apply for this event'),
      entitled_qty: type('string').describe('Quantity of shares entitled to receive cash in lieu'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      foreign: type("'true' | 'false'").describe(
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      ),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('Cash payout per share'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      special: type("'true' | 'false'").describe(
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Substitute payment in lieu of dividend')

export type DIVSPDActivityV2Schema = typeof DIVSPDActivityV2Schema.infer

export const CommonCDIVActivityV2Schema = type({
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  'due_bill_off_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills stop applying for this event'),
  'due_bill_on_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills begin to apply for this event'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  foreign: type("'true' | 'false'").describe(
    'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
  ),
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  rate: type('string').describe('Dividend rate per share'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  special: type("'true' | 'false'").describe(
    'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
  ),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
})

export type CommonCDIVActivityV2Schema = typeof CommonCDIVActivityV2Schema.infer

export const CDIVActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonCDIVActivityV2Schema),
)
  .and(
    type({
      cash_payout: type('string').describe('Total cash amount paid'),
      entitled_qty: type('string').describe(
        'Quantity of shares entitled to receive the dividend or return of capital',
      ),
    }),
  )
  .describe('Cash-dividend related details. Used for both Cash Dividend and Return of Capital.')

export type CDIVActivityV2Schema = typeof CDIVActivityV2Schema.infer

export const CommonSDIVActivityV2Schema = type({
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  rate: type('string').describe('Dividend rate per share'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
})

export type CommonSDIVActivityV2Schema = typeof CommonSDIVActivityV2Schema.infer

export const SDIVActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSDIVActivityV2Schema),
)
  .and(
    type({
      entitled_qty: type('string').describe('Quantity of shares entitled to receive the dividend'),
      new_qty: type('string').describe('The total number of shares after the dividend'),
      paid_qty: type('string').describe('The paid quantity'),
    }),
  )
  .describe('Stock dividend')

export type SDIVActivityV2Schema = typeof SDIVActivityV2Schema.infer

export const CGDActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cash_payout: type('string').describe('Cash amount paid for this leg'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      entitled_qty: type('string').describe(
        'Quantity of shares entitled to receive the capital gains distribution',
      ),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      'long_term_rate?': type('string').describe(
        'Long-term capital gains distribution rate per share, when applicable',
      ),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('Distribution rate per share for this leg (LTCG or STCG)'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      'short_term_rate?': type('string').describe(
        'Short-term capital gains distribution rate per share, when applicable',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe(
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  )

export type CGDActivityV2Schema = typeof CGDActivityV2Schema.infer

export const CommonSplitActivityV2Schema = type({
  new_cusip: type('string').describe('CUSIP of the new security after the split'),
  'new_isin?': type('string').describe('ISIN of the new security after the split'),
  new_rate: type('string').describe('Ratio of new shares received'),
  old_cusip: type('string').describe('CUSIP of the old security before the split'),
  'old_isin?': type('string').describe('ISIN of the old security before the split'),
  old_rate: type('string').describe('Ratio of old shares exchanged'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
})

export type CommonSplitActivityV2Schema = typeof CommonSplitActivityV2Schema.infer

export const CommonSplitStockActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSplitActivityV2Schema),
).and(
  type({
    new_qty: type('string').describe('The new quantity after the split'),
    old_qty: type('string').describe('The old quantity before the split'),
  }),
)

export type CommonSplitStockActivityV2Schema = typeof CommonSplitStockActivityV2Schema.infer

export const ForwardSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      'due_bill_redemption_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills related to the split are redeemed'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security being split'),
    }),
  )
  .describe('Forward stock split')

export type ForwardSplitActivityV2Schema = typeof ForwardSplitActivityV2Schema.infer

export const ReverseSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'new_symbol?': type('string').describe('Symbol of the new security after the split'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Reverse stock split')

export type ReverseSplitActivityV2Schema = typeof ReverseSplitActivityV2Schema.infer

export const UnitSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      alternate_cusip: type('string').describe('CUSIP for the alternate security after the split'),
      'alternate_isin?': type('string').describe('ISIN for the alternate security after the split'),
      alternate_qty: type('string').describe('Quantity of alternate shares received'),
      alternate_rate: type('string').describe('Ratio of alternate shares received'),
      alternate_symbol: type('string').describe(
        'Symbol for the alternate security after the split',
      ),
      effective_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When the unit split becomes effective'),
      new_symbol: type('string').describe('Symbol of the new security after the split'),
      old_symbol: type('string').describe('Symbol of the old security before the split'),
    }),
  )
  .describe('Unit split')

export type UnitSplitActivityV2Schema = typeof UnitSplitActivityV2Schema.infer

export const CommonSpinoffActivityV2Schema = type({
  'due_bill_redemption_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills related to the spinoff are redeemed'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  new_cusip: type('string').describe('CUSIP of the new security'),
  'new_isin?': type('string').describe('ISIN of the new security'),
  new_price: type('string').describe('Market price of new shares after the spinoff'),
  new_rate: type('string').describe('Ratio of new shares received'),
  new_symbol: type('string').describe('Symbol of the new security'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  source_cusip: type('string').describe('CUSIP of the parent security'),
  'source_isin?': type('string').describe('ISIN of the parent security'),
  source_price: type('string').describe('Market price of parent shares before the spinoff'),
  source_rate: type('string').describe('Ratio of parent shares'),
  source_symbol: type('string').describe('Symbol of the parent security'),
})

export type CommonSpinoffActivityV2Schema = typeof CommonSpinoffActivityV2Schema.infer

export const SpinoffActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSpinoffActivityV2Schema),
)
  .and(
    type({
      new_qty: type('string').describe('The new quantity'),
      source_qty: type('string').describe('The source quantity'),
    }),
  )
  .describe('Spinoff')

export type SpinoffActivityV2Schema = typeof SpinoffActivityV2Schema.infer

export const CommonMAActivityV2Schema = type({
  acquiree_cusip: type('string').describe('CUSIP of the acquiree'),
  'acquiree_isin?': type('string').describe('ISIN of the acquiree'),
  'acquiree_rate?': type('string').describe('Rate of the acquiree'),
  acquiree_symbol: type('string').describe('Symbol of the acquiree'),
  'acquirer_cusip?': type('string').describe('CUSIP of the acquirer'),
  'acquirer_isin?': type('string').describe('ISIN of the acquirer'),
  'acquirer_rate?': type('string').describe('Rate of the acquirer'),
  'acquirer_symbol?': type('string').describe('Symbol of the acquirer'),
  effective_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When the merger/acquisition becomes effective'),
  payable_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable date'),
})

export type CommonMAActivityV2Schema = typeof CommonMAActivityV2Schema.infer

export const MAActivityV2Schema = type(type(CommonCaActivityV2Schema).and(CommonMAActivityV2Schema))
  .and(
    type({
      acquiree_qty: type('string').describe('Quantity of the acquiree'),
      'acquirer_qty?': type('string').describe('Quantity of the acquirer'),
      'cash_payout?': type('string').describe('The cash payout'),
      'cash_rate?': type('string').describe('The cash rate'),
    }),
  )
  .describe('Merger and acquisition')

export type MAActivityV2Schema = typeof MAActivityV2Schema.infer

export const CommonNCActivityV2Schema = type({
  new_cusip: type('string').describe('New CUSIP for the name change'),
  new_symbol: type('string').describe('New symbol for the name change'),
  old_cusip: type('string').describe('Old CUSIP for the name change'),
  old_symbol: type('string').describe('Old symbol for the name change'),
})

export type CommonNCActivityV2Schema = typeof CommonNCActivityV2Schema.infer

export const NCActivityV2Schema = type(type(CommonCaActivityV2Schema).and(CommonNCActivityV2Schema))
  .and(type({ position_qty: type('string').describe('The position quantity') }))
  .describe('Name change')

export type NCActivityV2Schema = typeof NCActivityV2Schema.infer

export const FixedIncomeRedemptionActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      ca_id: type('string.uuid').describe('The unique identifier for this corporate action'),
      cash_payout: type('string').describe('The cash payout'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      payment_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payment date'),
      qty: type('string').describe('Quantity for the redemption'),
    }),
  )
  .describe('Redemption')

export type FixedIncomeRedemptionActivityV2Schema =
  typeof FixedIncomeRedemptionActivityV2Schema.infer

export const FixedIncomeInterestTypeSchema = type("'coupon' | 'accrued'").describe(
  'Distinguishes coupon payments from accrued interest on INT/FI activities.',
)

export type FixedIncomeInterestTypeSchema = typeof FixedIncomeInterestTypeSchema.infer

export const CommonFixedIncomeInterestActivityV2Schema = type({
  'accrued_interest_rate?': type('string').describe(
    'Accrued interest rate (present for accrued-interest-on-call variants)',
  ),
  cash_payout: type('string').describe('The cash payout for this interest activity'),
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  entitled_qty: type('string').describe('The entitled quantity (principal / face amount)'),
  interest_type: FixedIncomeInterestTypeSchema,
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'order_id?': type('string.uuid').describe(
    'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
  ),
  'parent_id?': type('string.uuid').describe(
    'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
  ),
  'payment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The payment date'),
  'price?': type('string').describe('Call price used for accrued-interest-on-call variants'),
  'rate?': type('string').describe('Coupon rate amount (present for regular coupon payments)'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The record date'),
}).describe(
  'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
)

export type CommonFixedIncomeInterestActivityV2Schema =
  typeof CommonFixedIncomeInterestActivityV2Schema.infer

export const FixedIncomeInterestActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(CommonFixedIncomeInterestActivityV2Schema)
  .describe('Fixed income interest (INT/FI)')

export type FixedIncomeInterestActivityV2Schema = typeof FixedIncomeInterestActivityV2Schema.infer

export const CommonREOActivityV2Schema = type({
  'cash_payout?': type('string').describe('Cash payout amount'),
  'cash_rate?': type('string').describe('Cash rate per share'),
  'cusip?': type('string').describe('CUSIP received on this stock leg'),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Effective date of the reorganization'),
  'isin?': type('string').describe('ISIN received on this stock leg'),
  'new_rate?': type('string').describe('New ratio for this stock leg'),
  payable_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payable date of the reorganization'),
  'qty?': type('string').describe('Quantity received on this stock leg'),
  'removed_qty?': type('string').describe('Positive quantity removed from the source position'),
  source_cusip: type('string').describe('CUSIP of the source security'),
  'source_isin?': type('string').describe('ISIN of the source security'),
  'source_qty?': type('string').describe('Source position quantity'),
  'source_rate?': type('string').describe('Source ratio for this stock leg'),
  source_symbol: type('string').describe('Symbol of the source security'),
  'symbol?': type('string').describe('Symbol received on this stock leg'),
}).describe(
  'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
)

export type CommonREOActivityV2Schema = typeof CommonREOActivityV2Schema.infer

export const REOActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(CommonREOActivityV2Schema)
  .describe('Reorganization (REO)')

export type REOActivityV2Schema = typeof REOActivityV2Schema.infer

export const RightsDistributionActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The expiration date for the rights distribution'),
      new_cusip: type('string').describe('The new CUSIP'),
      new_qty: type('string').describe('The new quantity'),
      new_symbol: type('string').describe('The new symbol'),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('The rate for the rights distribution'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      source_cusip: type('string').describe('The source CUSIP'),
      source_qty: type('string').describe('The source quantity'),
      source_symbol: type('string').describe('The source symbol'),
    }),
  )
  .describe('Rights distribution')

export type RightsDistributionActivityV2Schema = typeof RightsDistributionActivityV2Schema.infer

export const CommonVOFSubtypeActivityV2Schema = type({
  'new_cusip?': type('string').describe('CUSIP of the new security'),
  'new_symbol?': type('string').describe('Symbol of the new security'),
  source_cusip: type('string').describe('CUSIP of the parent security'),
  source_symbol: type('string').describe('Symbol of the parent security'),
})

export type CommonVOFSubtypeActivityV2Schema = typeof CommonVOFSubtypeActivityV2Schema.infer

export const RightsSubscriptionElectionActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type RightsSubscriptionElectionActivityV2Schema =
  typeof RightsSubscriptionElectionActivityV2Schema.infer

export const TenderOfferActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type TenderOfferActivityV2Schema = typeof TenderOfferActivityV2Schema.infer

export const ExchangeOfferActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type ExchangeOfferActivityV2Schema = typeof ExchangeOfferActivityV2Schema.infer

export const WarrantExerciseElectionActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type WarrantExerciseElectionActivityV2Schema =
  typeof WarrantExerciseElectionActivityV2Schema.infer

export const WRMActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      removed_qty: type('string').describe('The removed quantity'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Worthless Removal')

export type WRMActivityV2Schema = typeof WRMActivityV2Schema.infer

export const CommonOPCAActivityV2Schema = type(CommonCaActivityV2Schema).and(
  type({
    new_contract_symbol: type('string').describe('The new contract symbol'),
    'new_qty?': type('string').describe(
      "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
    ),
    old_contract_symbol: type('string').describe('The old contract symbol'),
    'old_qty?': type('string').describe(
      "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
    ),
    'qty?': type('string').describe(
      "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
    ),
  }),
)

export type CommonOPCAActivityV2Schema = typeof CommonOPCAActivityV2Schema.infer

export const OpcaCDIVActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonCDIVActivityV2Schema)
  .describe('Options corporate action of cash dividend or return of capital')

export type OpcaCDIVActivityV2Schema = typeof OpcaCDIVActivityV2Schema.infer

export const OpcaSDIVActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonSDIVActivityV2Schema)
  .describe('Options corporate action of stock dividend')

export type OpcaSDIVActivityV2Schema = typeof OpcaSDIVActivityV2Schema.infer

export const OpcaMAActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonMAActivityV2Schema)
  .describe('Options corporate action of Mergers & Acquisitions')

export type OpcaMAActivityV2Schema = typeof OpcaMAActivityV2Schema.infer

export const OpcaNCActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonNCActivityV2Schema)
  .describe('Options corporate action of name changes')

export type OpcaNCActivityV2Schema = typeof OpcaNCActivityV2Schema.infer

export const OpcaSPINActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonSpinoffActivityV2Schema)
  .describe('Options corporate action of spin-offs')

export type OpcaSPINActivityV2Schema = typeof OpcaSPINActivityV2Schema.infer

export const OpcaFSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      'due_bill_redemption_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills related to the split are redeemed'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Options corporate action of forward-splits')

export type OpcaFSPLITActivityV2Schema = typeof OpcaFSPLITActivityV2Schema.infer

export const OpcaUSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      alternate_cusip: type('string').describe('CUSIP for the alternate security after the split'),
      alternate_rate: type('string').describe('Ratio of alternate shares received'),
      alternate_symbol: type('string').describe(
        'Symbol for the alternate security after the split',
      ),
      effective_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When the unit split becomes effective'),
      new_symbol: type('string').describe('Symbol of the new security after the unit split'),
      old_symbol: type('string').describe(
        'The old symbol of the security involved with the activity',
      ),
    }),
  )
  .describe('Options corporate action of unit-splits')

export type OpcaUSPLITActivityV2Schema = typeof OpcaUSPLITActivityV2Schema.infer

export const OpcaRSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'new_symbol?': type('string').describe('Symbol of the new security after the split'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Options corporate action of reverse-splits')

export type OpcaRSPLITActivityV2Schema = typeof OpcaRSPLITActivityV2Schema.infer

export const OpcaCGDActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the underlying security'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for the underlying capital gains distribution'),
      'isin?': type('string').describe('The ISIN of the underlying security, when applicable'),
      'long_term_rate?': type('string').describe(
        'Long-term capital gains distribution rate per share, when applicable',
      ),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for the underlying capital gains distribution'),
      rate: type('string').describe(
        'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      ),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for the underlying capital gains distribution'),
      'short_term_rate?': type('string').describe(
        'Short-term capital gains distribution rate per share, when applicable',
      ),
      symbol: type('string').describe('The symbol of the underlying security'),
    }),
  )
  .describe(
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  )

export type OpcaCGDActivityV2Schema = typeof OpcaCGDActivityV2Schema.infer

export const CommonOptionsActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  type({
    'contract_symbol?': type('string').describe(
      'The contract symbol of the security involved with the activity',
    ),
    'cusip?': type('string').describe('The CUSIP of the security involved with the activity'),
    'symbol?': type('string').describe('The symbol of the security involved with the activity'),
    group_id: 'unknown',
  }).describe('Shared fields for option-related non-trade activity records.'),
)

export type CommonOptionsActivityV2Schema = typeof CommonOptionsActivityV2Schema.infer

export const OPASNActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option assignment')

export type OPASNActivityV2Schema = typeof OPASNActivityV2Schema.infer

export const OPEXCActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option exercise')

export type OPEXCActivityV2Schema = typeof OPEXCActivityV2Schema.infer

export const OPEXPActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option expiry')

export type OPEXPActivityV2Schema = typeof OPEXPActivityV2Schema.infer

export const OPTRDActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Trading activity that is paired with the assignment/exercise')

export type OPTRDActivityV2Schema = typeof OPTRDActivityV2Schema.infer

export const OPCSHActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option cash deliverable for non-standard contracts')

export type OPCSHActivityV2Schema = typeof OPCSHActivityV2Schema.infer

export const FOPTActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      contra: type('string').describe('Contra for the transfer'),
      external_id: type('string').describe('External ID of the transfer'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Free-of-payment (FOP) transfers')

export type FOPTActivityV2Schema = typeof FOPTActivityV2Schema.infer

export const DIVNRAActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      parent_id: type('string.uuid').describe('The ref_id of the parent dividend'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
      'tax_country?': type('string').describe(
        'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
      ),
      'tax_rate?': type('string').describe(
        'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
      ),
    }),
  )
  .describe('Dividend withholding for non resident aliens')

export type DIVNRAActivityV2Schema = typeof DIVNRAActivityV2Schema.infer

export const DIVWHActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      parent_id: type('string.uuid').describe('The ref_id of the parent dividend'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Dividend tax withholding (e.g. foreign withholding on global securities)')

export type DIVWHActivityV2Schema = typeof DIVWHActivityV2Schema.infer

export const CommonJournalActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ 'journal_id?': type('string.uuid').describe("The journal's ID") }))
  .describe('Shared fields for journal non-trade activity records.')

export type CommonJournalActivityV2Schema = typeof CommonJournalActivityV2Schema.infer

export const JNLSActivityV2Schema = type(CommonJournalActivityV2Schema)
  .and(
    type({
      'issuer?': type('string').describe(
        'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Journal entry (stock)')

export type JNLSActivityV2Schema = typeof JNLSActivityV2Schema.infer

export const JNLCActivityV2Schema = type(CommonJournalActivityV2Schema)
  .and(type({}))
  .describe('Journal entry (cash)')

export type JNLCActivityV2Schema = typeof JNLCActivityV2Schema.infer

export const CSWActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ 'bank_transaction_id?': type('string.uuid').describe("The bank transaction's ID") }))
  .describe('Cash withdrawal')

export type CSWActivityV2Schema = typeof CSWActivityV2Schema.infer

export const FEEActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      'execution_id?': type('string.uuid').describe(
        'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
      ),
      'order_id?': type('string.uuid').describe(
        'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
      ),
      'parent_id?': type('string.uuid').describe(
        "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
      ),
      'swap_rate?': type('string').describe(
        'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
      ),
    }),
  )
  .describe('Fee')

export type FEEActivityV2Schema = typeof FEEActivityV2Schema.infer

export const MEMActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ transfer_id: type('string.uuid').describe("The transfer's ID") }))
  .describe('Instant funding memopost')

export type MEMActivityV2Schema = typeof MEMActivityV2Schema.infer

export const OCTActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      symbol: type('string').describe(
        'The symbol of the asset involved with the on chain transaction',
      ),
      transfer_id: type('string.uuid').describe(
        'The transfer ID of the associated deposit or withdrawal',
      ),
    }),
  )
  .describe('On chain transaction (blockchain deposit/withdrawal)')

export type OCTActivityV2Schema = typeof OCTActivityV2Schema.infer

export const FXTRDActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      'order_id?': type('string.uuid').describe(
        'Order ID of the conversion, when the activity has one.',
      ),
      'swap_rate?': type('string').describe(
        'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
      ),
    }),
  )
  .describe('Currency conversion.')

export type FXTRDActivityV2Schema = typeof FXTRDActivityV2Schema.infer

export const ActivityV2DetailNTASchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        DIVSPDActivityV2Schema,
                                                                                      ).or(
                                                                                        CDIVActivityV2Schema,
                                                                                      ),
                                                                                    ).or(
                                                                                      SDIVActivityV2Schema,
                                                                                    ),
                                                                                  ).or(
                                                                                    CGDActivityV2Schema,
                                                                                  ),
                                                                                ).or(
                                                                                  ForwardSplitActivityV2Schema,
                                                                                ),
                                                                              ).or(
                                                                                ReverseSplitActivityV2Schema,
                                                                              ),
                                                                            ).or(
                                                                              UnitSplitActivityV2Schema,
                                                                            ),
                                                                          ).or(
                                                                            SpinoffActivityV2Schema,
                                                                          ),
                                                                        ).or(MAActivityV2Schema),
                                                                      ).or(NCActivityV2Schema),
                                                                    ).or(
                                                                      FixedIncomeRedemptionActivityV2Schema,
                                                                    ),
                                                                  ).or(
                                                                    FixedIncomeInterestActivityV2Schema,
                                                                  ),
                                                                ).or(REOActivityV2Schema),
                                                              ).or(
                                                                RightsDistributionActivityV2Schema,
                                                              ),
                                                            ).or(
                                                              RightsSubscriptionElectionActivityV2Schema,
                                                            ),
                                                          ).or(TenderOfferActivityV2Schema),
                                                        ).or(ExchangeOfferActivityV2Schema),
                                                      ).or(WarrantExerciseElectionActivityV2Schema),
                                                    ).or(WRMActivityV2Schema),
                                                  ).or(OpcaCDIVActivityV2Schema),
                                                ).or(OpcaSDIVActivityV2Schema),
                                              ).or(OpcaMAActivityV2Schema),
                                            ).or(OpcaNCActivityV2Schema),
                                          ).or(OpcaSPINActivityV2Schema),
                                        ).or(OpcaFSPLITActivityV2Schema),
                                      ).or(OpcaUSPLITActivityV2Schema),
                                    ).or(OpcaRSPLITActivityV2Schema),
                                  ).or(OpcaCGDActivityV2Schema),
                                ).or(OPASNActivityV2Schema),
                              ).or(OPEXCActivityV2Schema),
                            ).or(OPEXPActivityV2Schema),
                          ).or(OPTRDActivityV2Schema),
                        ).or(OPCSHActivityV2Schema),
                      ).or(AcatsActivityV2Schema),
                    ).or(AcatcActivityV2Schema),
                  ).or(FOPTActivityV2Schema),
                ).or(DIVNRAActivityV2Schema),
              ).or(DIVWHActivityV2Schema),
            ).or(JNLSActivityV2Schema),
          ).or(JNLCActivityV2Schema),
        ).or(CSWActivityV2Schema),
      ).or(FEEActivityV2Schema),
    ).or(MEMActivityV2Schema),
  ).or(OCTActivityV2Schema),
).or(FXTRDActivityV2Schema)

export type ActivityV2DetailNTASchema = typeof ActivityV2DetailNTASchema.infer

export const ActivityEventV2Schema = type(ActivityEventV2CommonFieldsSchema)
  .and(type({ details: type(ActivityV2DetailTRDSchema).or(ActivityV2DetailNTASchema) }))
  .describe('Represents an account activity, sent over the Event Streaming API.')

export type ActivityEventV2Schema = typeof ActivityEventV2Schema.infer

export const ActivitySubTypeSchema = type('string').describe(
  'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (1 cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
)

export type ActivitySubTypeSchema = typeof ActivitySubTypeSchema.infer

export const ActivityTypeSchema = type
  .enumerated(
    'FILL',
    'ACATC',
    'ACATS',
    'ALLOC',
    'CFEE',
    'CGD',
    'CIL',
    'CORR',
    'CSD',
    'CSR',
    'CSW',
    'DIV',
    'DIVCGL',
    'DIVCGS',
    'DIVFEE',
    'DIVFT',
    'DIVNRA',
    'DIVROC',
    'DIVTW',
    'DIVTXEX',
    'DIVWH',
    'DTCS',
    'DVF',
    'ECEXP',
    'EXTRD',
    'FEE',
    'FIMAT',
    'FXCNV',
    'FXTRD',
    'INT',
    'INTNRA',
    'INTTW',
    'INVPNL',
    'JNL',
    'JNLC',
    'JNLS',
    'MA',
    'MEM',
    'NC',
    'OPASN',
    'OPCA',
    'OPCSH',
    'OPEXC',
    'OPEXP',
    'OPTRD',
    'PTC',
    'PTR',
    'REO',
    'REORG',
    'SC',
    'SEG',
    'SPIN',
    'SPLIT',
    'SSO',
    'SSP',
    'SUB',
    'VOF',
    'WH',
    'FOPT',
    'OCT',
  )
  .describe(
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits ECJL, crypto-deposit JNLC, and SWP.\n\nTRANS and MISC are filter aliases. They are not returned as activity_type.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type FILL.\n\n- FILL\n  Order fills (both partial and full fills)\n\n- ACATC\n  ACATS IN/OUT (Cash)\n\n- ACATS\n  ACATS IN/OUT (Securities)\n\n- ALLOC\n  Allocation\n\n- CFEE\n  Crypto fee\n\n- CGD\n  Capital gains distribution\n\n- CIL\n  Cash in lieu of stock\n\n- CORR\n  Correction\n\n- CSD\n  Cash deposit (+), including returned withdrawals\n\n- CSR\n  Cash receipt (-)\n\n- CSW\n  Cash withdrawal (-), including returned deposits\n\n- DIV\n  Dividends\n\n- DIVCGL\n  Dividend (capital gains long term)\n\n- DIVCGS\n  Dividend (capital gains short term)\n\n- DIVFEE\n  Dividend fee\n\n- DIVFT\n  Dividend adjusted (Foreign Tax Withheld)\n\n- DIVNRA\n  Dividend adjusted (NRA Withheld)\n\n- DIVROC\n  Dividend return of capital\n\n- DIVTW\n  Dividend adjusted (Tefra Withheld)\n\n- DIVTXEX\n  Dividend (tax exempt)\n\n- DIVWH\n  Dividend withholding\n\n- DTCS\n  DTC security settlement\n\n- DVF\n  DVP flip\n\n- ECEXP\n  Event contract expiration\n\n- EXTRD\n  External trade\n\n- FEE\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n\n- FIMAT\n  Fixed income maturity\n\n- FXCNV\n  FX conversion\n\n- FXTRD\n  FX trade\n\n- INT\n  Interest (credit/margin)\n\n- INTNRA\n  Interest adjusted (NRA Withheld)\n\n- INTTW\n  Interest adjusted (Tefra Withheld)\n\n- INVPNL\n  Inventory profit and loss\n\n- JNL\n  Journal entry\n\n- JNLC\n  Journal entry (cash)\n\n- JNLS\n  Journal entry (stock)\n\n- MA\n  Merger/Acquisition\n\n- MEM\n  Memopost\n\n- NC\n  Name change\n\n- OPASN\n  Option assignment\n\n- OPCA\n  Option corporate action\n\n- OPCSH\n  Option cash deliverable for non-standard contracts\n\n- OPEXC\n  Option exercise\n\n- OPEXP\n  Option expiration\n\n- OPTRD\n  Option trade\n\n- PTC\n  Pass Thru Charge\n\n- PTR\n  Pass Thru Rebate\n\n- REO\n  Reorganization\n\n- REORG\n  Worthless removal CA\n\n- SC\n  Symbol change\n\n- SEG\n  Segregation\n\n- SPIN\n  Stock spinoff\n\n- SPLIT\n  Stock split\n\n- SSO\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n\n- SSP\n  Former stock split code. Current splits use `SPLIT`.\n\n- SUB\n  Subscription\n\n- VOF\n  Voluntary offering (tender, warrant, rights, or exchange offers)\n\n- WH\n  Withholding\n\n- FOPT\n  Free of Payment Transfers\n\n- OCT\n  On chain transactions (blockchain deposits/withdrawals)',
  )

export type ActivityTypeSchema = typeof ActivityTypeSchema.infer

export const ActivityTypeFilterSchema = type
  .enumerated(
    'ACATC',
    'ACATS',
    'ALLOC',
    'CFEE',
    'CGD',
    'CIL',
    'CSD',
    'CSR',
    'CSW',
    'DIV',
    'DIVCGL',
    'DIVCGS',
    'DIVFEE',
    'DIVFT',
    'DIVNRA',
    'DIVROC',
    'DIVTW',
    'DIVTXEX',
    'DIVWH',
    'DVF',
    'ECEXP',
    'EXTRD',
    'FEE',
    'FIMAT',
    'FXCNV',
    'FXTRD',
    'INT',
    'INTNRA',
    'INTTW',
    'INVPNL',
    'JNL',
    'JNLC',
    'JNLS',
    'MA',
    'MEM',
    'NC',
    'OCT',
    'OPASN',
    'OPCA',
    'OPCSH',
    'OPEXC',
    'OPEXP',
    'OPTRD',
    'PTC',
    'PTR',
    'REO',
    'REORG',
    'SC',
    'SPIN',
    'SPLIT',
    'SUB',
    'SWP',
    'TRD',
    'VOF',
    'WH',
    'FOPT',
    'FILL',
    'MISC',
    'TRANS',
  )
  .describe(
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- TRANS\n  Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.\n\n- MISC\n  A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  )

export type ActivityTypeFilterSchema = typeof ActivityTypeFilterSchema.infer

export const AddAssetToWatchlistRequestSchema = type({
  'symbol?': type('string').describe(
    'the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
  ),
}).describe('Request format used for appending an asset to an existing watchlist.')

export type AddAssetToWatchlistRequestSchema = typeof AddAssetToWatchlistRequestSchema.infer

export const AdvancedInstructionsSchema = type({
  'algorithm?': type("'DMA' | 'TWAP' | 'VWAP'").describe(
    'The advanced routing algorithm to use for the order',
  ),
  'destination?': type("'NYSE' | 'NASDAQ' | 'ARCA' | 'IEX' | 'MEMX'").describe(
    'Target exchange for order execution',
  ),
  'display_qty?': type('string').describe(
    'Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments',
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the algorithm is to be done executing. Must be within current market trading hours',
  ),
  'max_percentage?': type('string').describe(
    "Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision.",
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the algorithm is to start executing. Must be within current market trading hours',
  ),
}).describe(
  'Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router',
)

export type AdvancedInstructionsSchema = typeof AdvancedInstructionsSchema.infer

export const AssetAttributeSchema = type(
  "'ptp_no_exception' | 'ptp_with_exception' | 'ipo' | 'has_options' | 'options_late_close' | 'fractional_eh_enabled' | 'overnight_tradable' | 'overnight_halted'",
).describe(
  "Unique characteristic of an asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
)

export type AssetAttributeSchema = typeof AssetAttributeSchema.infer

export const AssetClassSchema = type(
  "'us_equity' | 'us_option' | 'crypto' | 'crypto_perp' | 'treasury' | 'corporate' | 'global_equity' | 'us_index' | 'us_equity_chain' | 'ipo'",
).describe(
  'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
)

export type AssetClassSchema = typeof AssetClassSchema.infer

export const ExchangeSchema = type(
  "'AMEX' | 'ARCA' | 'BATS' | 'NYSE' | 'NASDAQ' | 'NYSEARCA' | 'OTC' | 'CRYPTO' | 'TXSE' | 'ERSX' | 'CRXL' | 'ASCX' | 'INDEX' | ''",
).describe(
  'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
)

export type ExchangeSchema = typeof ExchangeSchema.infer

export const AssetsSchema = type({
  'attributes?': type(AssetAttributeSchema).array(),
  'borrow_status?': type("'easy_to_borrow' | 'hard_to_borrow'").describe(
    'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
  ),
  class: AssetClassSchema,
  'cusip?': type('string | null').describe(
    'The CUSIP identifier for the asset (US Equities only).\nTo request a specific CUSIP, please reach out to Alpaca support.\n',
  ),
  exchange: ExchangeSchema,
  fractionable: type('boolean').describe('Asset is fractionable or not'),
  id: type('string.uuid').describe(
    'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.\n',
  ),
  'maintenance_margin_requirement?': type('number').describe(
    '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
  ),
  'margin_requirement_long?': type('string').describe(
    "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
  ),
  'margin_requirement_short?': type('string').describe(
    "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
  ),
  marginable: type('boolean').describe('Asset is marginable or not'),
  'min_order_size?': type('string').describe(
    'Minimum order size. Field available for crypto only.',
  ),
  'min_trade_increment?': type('string').describe(
    'Amount a trade quantity can be incremented by. Field available for crypto only.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The official name of the asset'),
  'price_increment?': type('string').describe(
    'Amount the price can be incremented by. Field available for crypto only.',
  ),
  shortable: type('boolean').describe('Asset is shortable or not'),
  status: type("'active' | 'inactive'").describe('active or inactive'),
  symbol: type('string').describe('The symbol of the asset'),
  tradable: type('boolean').describe('Asset is tradable on Alpaca or not'),
}).describe(
  'The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false.\n',
)

export type AssetsSchema = typeof AssetsSchema.infer

export const CanceledOrderResponseSchema = type({
  'id?': type('string.uuid').describe('orderId'),
  'status?': type('number.integer').describe('http response code'),
}).describe('Represents the result of a request to cancel and order')

export type CanceledOrderResponseSchema = typeof CanceledOrderResponseSchema.infer

export const ClosePositionErrorSchema = type({
  'available?': type('string').describe(
    'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
  ),
  code: type('number.integer').describe(
    'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
  ),
  'existing_qty?': type('string').describe(
    'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
  ),
  'held_for_options?': type('string').describe(
    'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
  ),
  'held_for_orders?': type('string').describe(
    'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
  ),
  message: type('string').describe('Human-readable reason for the rejection.'),
  'symbol?': type('string').describe(
    'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'available',
          'code',
          'existing_qty',
          'held_for_options',
          'held_for_orders',
          'message',
          'symbol',
        ].includes(key) || type('string').allows(value),
    ),
  )
  .describe(
    "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  )

export type ClosePositionErrorSchema = typeof ClosePositionErrorSchema.infer

export const CorporateActionCaTypeSchema = type(
  "'Spinoff' | 'Merger' | 'Split' | 'Reorg' | 'Dividend'",
).describe('The type of corporate action.')

export type CorporateActionCaTypeSchema = typeof CorporateActionCaTypeSchema.infer

export const CorporateAnnouncementSchema = type({
  'ca_sub_type?': 'string',
  'ca_type?': CorporateActionCaTypeSchema,
  'cash?': 'string',
  'corporate_action_id?': 'string',
  'declaration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'id?': 'string',
  'initiating_original_cusip?': 'string',
  'initiating_symbol?': 'string',
  'new_rate?': 'string',
  'old_rate?': 'string',
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'target_original_cusip?': 'string',
  'target_symbol?': 'string',
}).describe('A corporate action announcement.')

export type CorporateAnnouncementSchema = typeof CorporateAnnouncementSchema.infer

export const CreateLocateRequestSchema = type({
  'all_or_none?': type('boolean').describe(
    'Reject the locate unless the full requested quantity is available.',
  ),
  'limit_price?': type('string | null').describe(
    'Maximum acceptable locate fee per share, as a decimal string in USD.\nIf omitted, any quoted fee is accepted.\n',
  ),
  qty: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .describe(
      'Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400.',
    ),
  symbol: type('string').describe('Stock symbol.'),
}).describe('Request to locate shares for a short sale.')

export type CreateLocateRequestSchema = typeof CreateLocateRequestSchema.infer

export const PositionIntentSchema = type(
  "'buy_to_open' | 'buy_to_close' | 'sell_to_open' | 'sell_to_close'",
).describe('Represents the desired position strategy.')

export type PositionIntentSchema = typeof PositionIntentSchema.infer

export const OrderSideSchema = type("'buy' | 'sell'").describe(
  'Represents which side this order was on:\n- buy\n- sell\nRequired for all order classes except for mleg.',
)

export type OrderSideSchema = typeof OrderSideSchema.infer

export const MLegOrderLegSchema = type({
  'position_intent?': PositionIntentSchema,
  ratio_qty: type('string').describe(
    'proportional quantity of this leg in relation to the overall multi-leg order qty',
  ),
  'side?': OrderSideSchema,
  symbol: type('string').describe('symbol or asset ID to identify the asset to trade'),
}).describe('Represents an individual leg of a multi-leg options order.')

export type MLegOrderLegSchema = typeof MLegOrderLegSchema.infer

export const OrderClassSchema = type("'simple' | 'bracket' | 'oco' | 'oto' | 'mleg' | ''").describe(
  'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
)

export type OrderClassSchema = typeof OrderClassSchema.infer

export const TimeInForceSchema = type("'day' | 'gtc' | 'opg' | 'cls' | 'ioc' | 'fok'").describe(
  'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction. Only available with API v2.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.',
)

export type TimeInForceSchema = typeof TimeInForceSchema.infer

export const OrderTypeSchema = type(
  "'market' | 'limit' | 'stop' | 'stop_limit' | 'trailing_stop'",
).describe(
  "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Multileg Options trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
)

export type OrderTypeSchema = typeof OrderTypeSchema.infer

export const CreateOrderRequestSchema = type({
  'advanced_instructions?': AdvancedInstructionsSchema,
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
    ),
  'extended_hours?': type('boolean').describe(
    '(default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`',
  ),
  'legs?': type(type(MLegOrderLegSchema).array())
    .and(type('unknown[] <= 4'))
    .describe('list of order legs (<= 4)'),
  'limit_price?': type('string').describe(
    'Required if type is `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.',
  ),
  'notional?': type('string').describe(
    'dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force.',
  ),
  'order_class?': OrderClassSchema,
  'position_intent?': PositionIntentSchema,
  'qty?': type('string').describe(
    'number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy.',
  ),
  'side?': OrderSideSchema,
  'stop_loss?': type({ 'limit_price?': 'string', 'stop_price?': 'string' }).describe(
    'Takes in string/number values for stop_price and limit_price',
  ),
  'stop_price?': type('string').describe('required if type is `stop` or `stop_limit`'),
  'symbol?': type('string').describe(
    'symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`.',
  ),
  'take_profit?': type({ 'limit_price?': 'string' }).describe(
    'Takes in a string/number value for limit_price',
  ),
  time_in_force: TimeInForceSchema,
  'trail_percent?': type('string').describe(
    'this or `trail_price` is required if type is `trailing_stop`',
  ),
  'trail_price?': type('string').describe(
    'this or `trail_percent` is required if type is `trailing_stop`',
  ),
  type: OrderTypeSchema,
}).describe('Represents a request to create an order.')

export type CreateOrderRequestSchema = typeof CreateOrderRequestSchema.infer

export const CreateWatchlistRequestSchema = type({
  name: type('string').describe('The watchlist name.'),
  'symbols?': type('string[]').describe(
    'List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
  ),
}).describe('Request format used for creating a new watchlist with a set of assets and name.')

export type CreateWatchlistRequestSchema = typeof CreateWatchlistRequestSchema.infer

export const CryptoChainSchema = type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
  'Chain identifier for multi-chain crypto assets.',
)

export type CryptoChainSchema = typeof CryptoChainSchema.infer

export const TravelRuleManualEntrySchema = type({
  vasp_name: type('string').describe('The name of the receiving exchange.'),
  vasp_website: type('string.url').describe("The receiving exchange's website."),
}).describe('Information about a beneficiary VASP that is not available in the VASP directory.')

export type TravelRuleManualEntrySchema = typeof TravelRuleManualEntrySchema.infer

export const TravelRuleInfoSchema = type({
  'beneficiary_country_of_residence?': type('string').describe(
    "ISO 3166-1 country code for the beneficiary's country of residence.",
  ),
  'beneficiary_entity_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's legal entity name (required for legal entities)"),
  'beneficiary_family_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's last name (required for natural persons)"),
  'beneficiary_geographic_address_building_number?': type('string').describe(
    "Building number in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_country?': type('string').describe(
    "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_post_code?': type('string').describe(
    "Postal code in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_street_name?': type('string').describe(
    "Street name in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_town_name?': type('string').describe(
    "Town or city in the beneficiary's geographic address.",
  ),
  'beneficiary_given_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's first name (required for natural persons)"),
  'beneficiary_is_self_hosted?': type('boolean').describe(
    'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
  ),
  'beneficiary_manual_entry?': TravelRuleManualEntrySchema,
  'beneficiary_vasp_id?': type('string')
    .and(/^did:[a-zA-Z0-9]*:.*$/)
    .describe("The W3C Decentralized Identifier (DID) representing the beneficiary's VASP."),
}).describe(
  'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
)

export type TravelRuleInfoSchema = typeof TravelRuleInfoSchema.infer

export const CreateWhitelistedAddressRequestSchema = type({
  'address?': type('string').describe('The address to be whitelisted'),
  'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
  'chain?': CryptoChainSchema,
  'travel_rule_info?': TravelRuleInfoSchema,
}).describe('Request format used for whitelisting a crypto address for transfers.')

export type CreateWhitelistedAddressRequestSchema =
  typeof CreateWhitelistedAddressRequestSchema.infer

export const TransferDirectionSchema = type("'INCOMING' | 'OUTGOING'")

export type TransferDirectionSchema = typeof TransferDirectionSchema.infer

export const CryptoTransferStatusSchema = type("'PROCESSING' | 'FAILED' | 'COMPLETE'")

export type CryptoTransferStatusSchema = typeof CryptoTransferStatusSchema.infer

export const CryptoTransferSchema = type({
  'amount?': type('string').describe(
    'Amount of transfer denominated in the underlying crypto asset',
  ),
  'asset?': type('string').describe('Symbol of crypto asset for given transfer (e.g. BTC)'),
  'chain?': type('string').describe('Underlying network for given transfer'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when transfer was created'),
  'direction?': TransferDirectionSchema,
  'fees?': 'string',
  'from_address?': type('string').describe('Originating address of the transfer'),
  'id?': type('string.uuid').describe('The crypto transfer ID'),
  'network_fee?': 'string',
  'status?': CryptoTransferStatusSchema,
  'to_address?': type('string').describe('Destination address of the transfer'),
  'tx_hash?': type('string').describe('On-chain transaction hash (e.g. 0xabc...xyz)'),
  'usd_value?': type('string').describe('Equivalent USD value at time of transfer'),
}).describe(
  "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
)

export type CryptoTransferSchema = typeof CryptoTransferSchema.infer

export const CryptoWalletSchema = type({
  'address?': 'string',
  'chain?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp (RFC3339) of account creation.'),
})

export type CryptoWalletSchema = typeof CryptoWalletSchema.infer

export const ErrorSchema = type({
  code: type('number').describe(
    'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
  ),
  message: type('string').describe('Human-readable reason for the rejection.'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'message?': 'string' }).describe('API error response.')

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ExchangeForPositionSchema = type(
  "'AMEX' | 'ARCA' | 'BATS' | 'NYSE' | 'NASDAQ' | 'NYSEARCA' | 'OTC' | 'CRYPTO' | 'TXSE' | 'ERSX' | 'CRXL' | 'ASCX' | 'INDEX' | ''",
).describe(
  'Represents the current exchanges Alpaca supports. List is currently:\n\nUS equities:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nCrypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nCrypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts)',
)

export type ExchangeForPositionSchema = typeof ExchangeForPositionSchema.infer

export const LocateQuoteErrorSchema = type({
  code: type(
    "'symbol_not_found' | 'easy_to_borrow' | 'threshold_security' | 'corporate_action' | 'quote_unavailable'",
  ).describe('Error code.'),
  message: type('string').describe('Error message.'),
  symbol: type('string').describe('Requested stock symbol that could not be quoted.'),
}).describe('Error returned for a symbol that could not be quoted.')

export type LocateQuoteErrorSchema = typeof LocateQuoteErrorSchema.infer

export const LocateQuoteSchema = type({
  available_qty: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Available locate quantity.'),
  'price?': type('string').describe('Locate fee per share. Omitted when no quantity is available.'),
  quoted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the quote was issued.'),
  symbol: type('string').describe('Stock symbol.'),
}).describe('Current locate pricing and availability for a symbol.')

export type LocateQuoteSchema = typeof LocateQuoteSchema.infer

export const ListLocateQuotesResponseSchema = type({
  'errors?': type(LocateQuoteErrorSchema).array().describe('Symbols that could not be quoted.'),
  quotes: type(LocateQuoteSchema).array().describe('Locate quotes returned for requested symbols.'),
}).describe('Response to a successful request for locate quotes.')

export type ListLocateQuotesResponseSchema = typeof ListLocateQuotesResponseSchema.infer

export const LocateStatusSchema = type("'active' | 'expired' | 'rejected'").describe(
  'Locate status.',
)

export type LocateStatusSchema = typeof LocateStatusSchema.infer

export const LocateSchema = type({
  all_or_none: type('boolean').describe('Whether the request required the full quantity.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when the locate was created.'),
  'expires_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the active locate expires. Omitted when rejected.'),
  id: type('string.uuid').describe('Locate ID.'),
  'limit_price?': type('string | null').describe(
    'Maximum acceptable fee per share from the request.',
  ),
  'located_price?': type('string | null').describe(
    'Locate fee per share in USD. Omitted when rejected.',
  ),
  'located_qty?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of shares located. Omitted when rejected.'),
  'rejection_reason?': type('string | null').describe('Machine-readable rejection reason.'),
  requested_qty: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of shares requested.'),
  status: LocateStatusSchema,
  symbol: type('string').describe('Stock symbol.'),
  'total_fee?': type('string | null').describe('Total locate fee in USD. Omitted when rejected.'),
}).describe('A locate request and its current lifecycle status.')

export type LocateSchema = typeof LocateSchema.infer

export const ListLocatesResponseSchema = type({
  locates: type(LocateSchema).array().describe('Locates matching the filter criteria.'),
  next_page_token: type('string | null').describe(
    'The token to use to retrieve the next page of results. If `null`, there are no more pages.',
  ),
}).describe('Response to a successful request for a list of locates.')

export type ListLocatesResponseSchema = typeof ListLocatesResponseSchema.infer

export const LocateErrorSchema = type({
  'code?': type(
    "'invalid_input' | 'invalid_request_body' | 'invalid_limit_price' | 'invalid_symbols' | 'symbol_not_found' | 'security_not_found' | 'insufficient_buying_power' | 'easy_to_borrow' | 'threshold_security' | 'idempotency_key_conflict' | 'quote_unavailable'",
  ).describe(
    'Machine-readable error code. Present on locate-specific 400 and create locate 422 errors.',
  ),
  message: type('string').describe('Error message.'),
}).describe(
  'Locates API error response. Locate-specific 400 and create locate 422 errors include a machine-readable `code`.',
)

export type LocateErrorSchema = typeof LocateErrorSchema.infer

export const NextPageTokenSchema = type('string | null').describe(
  'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
)

export type NextPageTokenSchema = typeof NextPageTokenSchema.infer

export const NonTradeActivitiesSchema = type({
  'activity_sub_type?': ActivitySubTypeSchema,
  'activity_type?': ActivityTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Valid only for non-trading activity types. Null for trading activities.'),
  'currency?': type('string').describe(
    'Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses.',
  ),
  'cusip?': type('string').describe(
    'The CUSIP of the security involved with the activity. Not present for all activity types.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date on which the activity occurred or on which the transaction associated with the activity settled.',
  ),
  'group_id?': type('string').describe(
    'ID used to link activities who share a sibling relationship.',
  ),
  'id?': type('string').describe(
    'An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
  ),
  'net_amount?': type('string').describe(
    'The net amount of money (positive or negative) associated with the activity.',
  ),
  'per_share_amount?': type('string').describe(
    'For dividend activities, the average amount paid per share. Not present for other activity types.',
  ),
  'qty?': type('string').describe(
    'For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.\n',
  ),
  'status?': type("'executed' | 'correct' | 'canceled'").describe('The activity status.'),
  'symbol?': type('string').describe(
    'The symbol of the security involved with the activity. Not present for all activity types.',
  ),
})

export type NonTradeActivitiesSchema = typeof NonTradeActivitiesSchema.infer

export const OptionDeliverableSchema = type({
  allocation_percentage: type('string').describe(
    'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
  ),
  amount: type('string').describe(
    'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
  ),
  'asset_id?': type('string.uuid').describe(
    'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
  ),
  delayed_settlement: type('boolean').describe(
    'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
  ),
  settlement_method: type("'BTOB' | 'CADF' | 'CAFX' | 'CCC'").describe(
    'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
  ),
  settlement_type: type("'T+0' | 'T+1' | 'T+2' | 'T+3' | 'T+4' | 'T+5'").describe(
    'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
  ),
  symbol: type('string').describe(
    'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
  ),
  type: type("'cash' | 'equity'").describe(
    'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
  ),
})

export type OptionDeliverableSchema = typeof OptionDeliverableSchema.infer

export const OptionContractStyleSchema = type("'american' | 'european'").describe(
  'The style of the option contract.',
)

export type OptionContractStyleSchema = typeof OptionContractStyleSchema.infer

export const OptionContractTypeSchema = type("'call' | 'put'").describe(
  'The type of the option contract.',
)

export type OptionContractTypeSchema = typeof OptionContractTypeSchema.infer

export const OptionContractSchema = type({
  'close_price?': type('string').describe('The close price of the option contract.'),
  'close_price_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the close price data.'),
  'deliverables?': type(OptionDeliverableSchema)
    .array()
    .describe(
      'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    ),
  expiration_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The expiration date of the option contract.'),
  id: type('string.uuid').describe('The unique identifier of the option contract.'),
  multiplier: type('string').describe(
    'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
  ),
  name: type('string').describe('The name of the option contract.'),
  'open_interest?': type('string').describe('The open interest of the option contract.'),
  'open_interest_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the open interest data.'),
  ppind: type('boolean').describe(
    'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
  ),
  'root_symbol?': type('string').describe('The root symbol of the option contract.'),
  size: type('string').describe(
    'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
  ),
  status: type("'active' | 'inactive'").describe('The status of the option contract.'),
  strike_price: type('string').describe('The strike price of the option contract.'),
  style: OptionContractStyleSchema,
  symbol: type('string').describe('The symbol representing the option contract.'),
  tradable: type('boolean').describe('Indicates whether the option contract is tradable.'),
  type: OptionContractTypeSchema,
  underlying_asset_id: type('string.uuid').describe(
    'The unique identifier of the underlying asset.',
  ),
  underlying_symbol: type('string').describe('The underlying symbol of the option contract.'),
})

export type OptionContractSchema = typeof OptionContractSchema.infer

export const OptionContractsResponseSchema = type({
  'next_page_token?': NextPageTokenSchema,
  option_contracts: type(OptionContractSchema).array(),
}).describe('Paginated list of option contracts.')

export type OptionContractsResponseSchema = typeof OptionContractsResponseSchema.infer

export const OrderGroupRoleSchema = type("'entry' | 'take_profit' | 'stop_loss'").describe(
  'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
)

export type OrderGroupRoleSchema = typeof OrderGroupRoleSchema.infer

export const OrderStatusSchema = type
  .enumerated(
    'new',
    'partially_filled',
    'filled',
    'done_for_day',
    'canceled',
    'expired',
    'replaced',
    'pending_cancel',
    'pending_replace',
    'accepted',
    'pending_new',
    'accepted_for_bidding',
    'pending_review',
    'stopped',
    'rejected',
    'suspended',
    'calculated',
    'held',
  )
  .describe(
    "An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:\n\n- new\n  The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.\n\n- partially_filled\n  The order has been partially filled.\n\n- filled\n  The order has been filled, and no further updates will occur for the order.\n\n- done_for_day\n  The order is done executing for the day, and will not receive further updates until the next trading day.\n\n- canceled\n  The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.\n\n- expired\n  The order has expired, and no further updates will occur for the order.\n\n- replaced\n  The order was replaced by another order, or was updated due to a market event such as corporate action.\n\n- pending_cancel\n  The order is waiting to be canceled.\n\n- pending_replace\n  The order is waiting to be replaced by another order. The order will reject cancel request while in this state.\n\nLess common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:\n\n- accepted\n  The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.\n\n- pending_new\n  The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.\n\n- accepted_for_bidding\n  The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.\n\n- pending_review\n  The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.\n\n- stopped\n  The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.\n\n- rejected\n  The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.\n\n- suspended\n  The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.\n\n- calculated\n  The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.\n\n\nAn order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired.",
  )

export type OrderStatusSchema = typeof OrderStatusSchema.infer

export const OrderLegSchema = type({
  'asset_class?': AssetClassSchema,
  'asset_id?': type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  'canceled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Client unique order ID'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expired_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'extended_hours?': type('boolean').describe(
    'If true, eligible for execution outside regular trading hours.',
  ),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'filled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'filled_avg_price?': type('string | null').describe('Filled average price'),
  'filled_qty?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Filled quantity'),
  'group_id?': type('string.uuid').describe(
    'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
  ),
  'group_role?': OrderGroupRoleSchema,
  'hwm?': type('string | null').describe(
    'The highest (lowest) market price seen since the trailing stop order was submitted.',
  ),
  'id?': type('string.uuid').describe('Order ID'),
  'legs?': type(type(type(type({})).array()).and(type('unknown[] <= 0')))
    .or('null')
    .describe(
      'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
    ),
  'limit_price?': type('string | null').describe('Limit price'),
  notional: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
    ),
  'order_class?': OrderClassSchema,
  'order_type?': type('string').describe('Deprecated in favour of the field "type".'),
  'position_intent?': PositionIntentSchema,
  qty: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points.',
    ),
  'replaced_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'replaced_by?': type('string.uuid | null').describe(
    'The order ID that this order was replaced by',
  ),
  'replaces?': type('string.uuid | null').describe('The order ID that this order replaces'),
  side: OrderSideSchema,
  'status?': OrderStatusSchema,
  'stop_price?': type('string | null').describe('Stop price'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  symbol: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Asset symbol'),
  time_in_force: TimeInForceSchema,
  'trail_percent?': type('string | null').describe(
    'The percent value away from the high water mark for trailing stop orders.',
  ),
  'trail_price?': type('string | null').describe(
    'The dollar value away from the high water mark for trailing stop orders.',
  ),
  type: OrderTypeSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs',
)

export type OrderLegSchema = typeof OrderLegSchema.infer

export const OrderSchema = type({
  'asset_class?': AssetClassSchema,
  'asset_id?': type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  'canceled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Client unique order ID'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expired_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'extended_hours?': type('boolean').describe(
    'If true, eligible for execution outside regular trading hours.',
  ),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'filled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'filled_avg_price?': type('string | null').describe('Filled average price'),
  'filled_qty?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Filled quantity'),
  'group_id?': type('string.uuid').describe(
    'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
  ),
  'group_role?': OrderGroupRoleSchema,
  'hwm?': type('string | null').describe(
    'The highest (lowest) market price seen since the trailing stop order was submitted.',
  ),
  'id?': type('string.uuid').describe('Order ID'),
  'legs?': type(type(OrderLegSchema).array())
    .or('null')
    .describe(
      'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`.',
    ),
  'limit_price?': type('string | null').describe('Limit price'),
  notional: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points.',
    ),
  'order_class?': OrderClassSchema,
  'order_type?': type('string').describe('Deprecated in favour of the field "type".'),
  'position_intent?': PositionIntentSchema,
  'qty?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`.',
    ),
  'ratio_qty?': type('string | null').describe(
    'The proportional quantity of this leg in relation to the overall multi-leg order quantity.',
  ),
  'replaced_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'replaced_by?': type('string.uuid | null').describe(
    'The order ID that this order was replaced by',
  ),
  'replaces?': type('string.uuid | null').describe('The order ID that this order replaces'),
  'side?': OrderSideSchema,
  'status?': OrderStatusSchema,
  'stop_price?': type('string | null').describe('Stop price'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'symbol?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Asset symbol, required for all order classes except for `mleg`'),
  time_in_force: TimeInForceSchema,
  'trail_percent?': type('string | null').describe(
    'The percent value away from the high water mark for trailing stop orders.',
  ),
  'trail_price?': type('string | null').describe(
    'The dollar value away from the high water mark for trailing stop orders.',
  ),
  type: OrderTypeSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'The Orders API allows a user to monitor, place and cancel their orders with Alpaca.\n\nEach order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.\n\nUpdates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state.',
)

export type OrderSchema = typeof OrderSchema.infer

export const PatchOrderRequestSchema = type({
  'advanced_instructions?': AdvancedInstructionsSchema,
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
    ),
  'limit_price?': type('string').describe(
    "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
  ),
  'notional?': type('string').describe(
    'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
  ),
  'qty?': type('string').describe(
    'number of shares to trade.\n\nYou can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.',
  ),
  'stop_price?': type('string').describe('required if original order type is limit or stop_limit'),
  'time_in_force?': TimeInForceSchema,
  'trail?': type('string').describe(
    'the new value of the trail_price or trail_percent value (works only for type="trailing_stop")',
  ),
}).describe(
  'Represents a request to patch an order.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
)

export type PatchOrderRequestSchema = typeof PatchOrderRequestSchema.infer

export const PortfolioHistoryTimeframeSchema = type(
  "'1D' | '1H' | '15Min' | '5Min' | '1Min'",
).describe('An interval, duration, or window of time.')

export type PortfolioHistoryTimeframeSchema = typeof PortfolioHistoryTimeframeSchema.infer

export const PortfolioHistorySchema = type({
  base_value: type('number | null').describe('Basis in dollar of the profit loss calculation.'),
  'base_value_asof?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
  ),
  'cashflow?': type({ '[string]': 'number[]' }).describe(
    'Accumulated value in dollar amount as of the end of each time window.',
  ),
  equity: type('number | null')
    .array()
    .describe('Equity value of the account in dollar amount as of the end of each time window.'),
  profit_loss: type('number | null').array().describe('Profit/loss in dollar from the base value.'),
  profit_loss_pct: type('number | null')
    .array()
    .describe('Profit/loss in percentage from the base value.'),
  timeframe: PortfolioHistoryTimeframeSchema,
  timestamp: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    ),
}).describe('Timeseries data for equity and profit loss information of the account.')

export type PortfolioHistorySchema = typeof PortfolioHistorySchema.infer

export const PortfolioHistoryErrorSchema = type({
  code: 'number.integer',
  message: 'string',
}).describe('Error returned by the portfolio history endpoint.')

export type PortfolioHistoryErrorSchema = typeof PortfolioHistoryErrorSchema.infer

export const USDPositionValuesSchema = type({
  avg_entry_price: type('string').describe('Average entry price of the position in USD'),
  'change_today?': type('string').describe('Percent change from last day price (by a factor of 1)'),
  cost_basis: type('string').describe('Total cost basis in USD'),
  'current_price?': type('string').describe('Current asset price per share in USD'),
  'lastday_price?': type('string').describe(
    "Last day's asset price per share based on the closing value of the last trading day in USD",
  ),
  'market_value?': type('string').describe('Total market value of the position in USD'),
  'unrealized_intraday_pl?': type('string').describe('Unrealized profit/loss in USD for the day'),
  'unrealized_intraday_plpc?': type('string').describe(
    'Unrealized intraday profit/loss percent (by a factor of 1)',
  ),
  'unrealized_pl?': type('string').describe('Unrealized profit/loss in USD'),
  'unrealized_plpc?': type('string').describe('Unrealized profit/loss percent (by a factor of 1)'),
}).describe('Position values in USD. This is returned for LCT (non-USD) accounts only.')

export type USDPositionValuesSchema = typeof USDPositionValuesSchema.infer

export const PositionSchema = type({
  asset_class: AssetClassSchema,
  asset_id: type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  asset_marginable: 'boolean',
  avg_entry_price: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Average entry price of the position'),
  'avg_entry_swap_rate?': type('string').describe(
    'The weighted-average exchange rate at the time the position was entered.',
  ),
  change_today: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Percent change from last day price (by a factor of 1)'),
  cost_basis: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Total cost basis in dollar'),
  current_price: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Current asset price per share'),
  exchange: ExchangeForPositionSchema,
  lastday_price: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "Last day's asset price per share based on the closing value of the last trading day",
    ),
  market_value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Total dollar amount of the position'),
  'prev_swap_rate?': type('string').describe(
    "The exchange rate as of the previous close (i.e. yesterday's rate)",
  ),
  qty: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The number of shares'),
  'qty_available?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Total number of shares available minus open orders / locked for options covered call',
    ),
  side: type("'long' | 'short'").describe('long'),
  'swap_rate?': type('string').describe(
    'The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts',
  ),
  symbol: type('string').describe('Symbol name of the asset'),
  unrealized_intraday_pl: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Unrealized profit/loss in dollars for the day'),
  unrealized_intraday_plpc: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Unrealized profit/loss percent (by a factor of 1)'),
  unrealized_pl: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Unrealized profit/loss in dollars'),
  unrealized_plpc: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Unrealized profit/loss percent (by a factor of 1)'),
  'usd?': USDPositionValuesSchema,
}).describe(
  "The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API.",
)

export type PositionSchema = typeof PositionSchema.infer

export const PositionClosedResponseSchema = type({
  'body?': type(OrderSchema)
    .or(ClosePositionErrorSchema)
    .describe(
      'The Order used to close out the position when `status` is 200; otherwise the error object.',
    ),
  status: type('number.integer').describe(
    'HTTP status code for the attempt to close this position',
  ),
  symbol: type('string').describe('Symbol name of the asset'),
}).describe(
  'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
)

export type PositionClosedResponseSchema = typeof PositionClosedResponseSchema.infer

export const VASPSchema = type({
  'address?': 'string',
  'city?': 'string',
  'country?': type('string').describe('ISO 3166-1 alpha-2 country code for the VASP.'),
  'did?': type('string')
    .and(/^did:[a-zA-Z0-9]*:.*$/)
    .describe('The W3C Decentralized Identifier (DID) representing the VASP.'),
  'emailDomain?': 'string',
  id: type('string').describe('Opaque identifier for the VASP directory record.'),
  name: 'string',
  'postalCode?': 'string',
  'state?': 'string',
  'website?': 'string.url',
}).describe('Virtual Asset Service Provider returned by the directory search.')

export type VASPSchema = typeof VASPSchema.infer

export const SearchVASPsResponseSchema = type({
  'page?': 'number.integer',
  'pages?': 'number.integer',
  'total?': type('number.integer').describe('Total count of matching records.'),
  vasps: type(VASPSchema).array(),
}).describe('Paginated VASP directory search results.')

export type SearchVASPsResponseSchema = typeof SearchVASPsResponseSchema.infer

export const TokenizationIssuerSchema = type(
  "'binance' | 'bitget' | 'coinbase' | 'ondo' | 'robinhood' | 'st0x' | 'xstocks'",
).describe("The tokenized asset's issuer")

export type TokenizationIssuerSchema = typeof TokenizationIssuerSchema.infer

export const TokenizationNetworkSchema = type(
  "'arbitrum' | 'base' | 'binance' | 'cronos' | 'ethereum' | 'hypercore' | 'hyperevm' | 'mantle' | 'robinhood' | 'solana' | 'ton' | 'tron'",
).describe("The token's blockchain network")

export type TokenizationNetworkSchema = typeof TokenizationNetworkSchema.infer

export const TokenizationMintRequestSchema = type({
  'client_request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
    ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The underlying quantity to convert into the tokenized asset. It can be fractional.',
  ),
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  wallet_address: type('string').describe('The wallet address to receive the tokenized asset'),
})

export type TokenizationMintRequestSchema = typeof TokenizationMintRequestSchema.infer

export const TokenizationRequestStatusSchema = type(
  "'pending' | 'rejected' | 'completed'",
).describe('Status of the tokenization request')

export type TokenizationRequestStatusSchema = typeof TokenizationRequestStatusSchema.infer

export const TokenizationMintResponseSchema = type({
  'client_request_id?': type('string').describe(
    'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert for this tokenization request. It can be fractional.',
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tokenization_request_id: type('string').describe(
    'Unique identifier of the tokenization request set by Alpaca',
  ),
  underlying_symbol: type('string').describe('The underlying asset symbol'),
})

export type TokenizationMintResponseSchema = typeof TokenizationMintResponseSchema.infer

export const TokenizationTransferStatusSchema = type(
  "'pending' | 'completed' | 'rejected'",
).describe(
  'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
)

export type TokenizationTransferStatusSchema = typeof TokenizationTransferStatusSchema.infer

export const TokenizationRequestTypeSchema = type("'mint' | 'redeem'").describe(
  'Tokenization request type',
)

export type TokenizationRequestTypeSchema = typeof TokenizationRequestTypeSchema.infer

export const TokenizationRequestSchema = type({
  'account?': type('string').describe(
    '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
  ),
  'client_account_id?': type('string.uuid').describe(
    'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
  ),
  'client_external_account_id?': type('string').describe(
    'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
  ),
  'client_request_id?': type('string').describe(
    'Authorized Participant-supplied label associated with this tokenization request',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fees?': type('string | null').describe('Fees charged for this tokenization request'),
  issuer: TokenizationIssuerSchema,
  'issuer_account?': type('string').describe(
    "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
  ),
  'issuer_request_id?': type('string | null').describe(
    'Unique identifier of the tokenization request set by the issuer',
  ),
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert for this tokenization request. It can be fractional.',
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tokenization_request_id: type('string').describe(
    'Unique identifier of the tokenization request set by Alpaca',
  ),
  'transfer_status?': TokenizationTransferStatusSchema,
  'tx_hash?': type('string | null').describe(
    'Transaction hash of the completed request on the blockchain',
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  wallet_address: type('string').describe(
    'The wallet address associated with this tokenization request',
  ),
})

export type TokenizationRequestSchema = typeof TokenizationRequestSchema.infer

export const TradingActivitiesSchema = type({
  'activity_type?': ActivityTypeSchema,
  'cum_qty?': type('string').describe(
    'The cumulative quantity of shares involved in the execution.',
  ),
  'id?': type('string').describe(
    'An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results.',
  ),
  'leaves_qty?': type('string').describe(
    'For partially_filled orders, the quantity of shares that are left to be filled.\n',
  ),
  'order_id?': type('string.uuid').describe('The id for the order that filled.'),
  'order_status?': OrderStatusSchema,
  'price?': type('string').describe('The per-share price that the trade was executed at.'),
  'qty?': type('string').describe('The number of shares involved in the trade execution.'),
  'side?': type("'buy' | 'sell' | 'sell_short'").describe(
    'Side of the fill. Includes `sell_short` when the fill short-sells.',
  ),
  'symbol?': type('string').describe('The symbol of the security being traded.'),
  'transaction_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the execution occurred.'),
  'type?': type("'fill' | 'partial_fill'").describe('fill or partial_fill'),
})

export type TradingActivitiesSchema = typeof TradingActivitiesSchema.infer

export const TravelRuleValidationErrorCodeSchema = type(
  "'INVALID_DATA' | 'UNKNOWN_VASP' | 'ADDRESS_BELONGS_TO_VASP' | 'TRAVEL_RULE_ACTION_REQUIRED' | 'BENEFICIARY_NAME_REQUIRED'",
).describe('Machine-readable code identifying the travel rule validation failure.')

export type TravelRuleValidationErrorCodeSchema = typeof TravelRuleValidationErrorCodeSchema.infer

export const TravelRuleFieldOptionSchema = type({
  description: 'string',
  value: 'string',
}).describe('Allowed value for a travel rule field that accepts a fixed set of choices.')

export type TravelRuleFieldOptionSchema = typeof TravelRuleFieldOptionSchema.infer

export const TravelRuleRequiredFieldSchema = type({
  description: 'string',
  field: 'string',
  'options?': type(type(TravelRuleFieldOptionSchema).array())
    .or('null')
    .describe("List of valid choices for 'enum' types. Null for simple strings or booleans."),
  value_type: "'string' | 'bool'",
}).describe('Request field required to complete a travel rule action.')

export type TravelRuleRequiredFieldSchema = typeof TravelRuleRequiredFieldSchema.infer

export const TravelRuleNextActionSchema = type({
  description: 'string',
  name: 'string',
  'required_fields?': type(TravelRuleRequiredFieldSchema).array(),
  type: "'REQUIRED' | 'ONE_OF'",
}).describe('Action the client must take to satisfy travel rule requirements.')

export type TravelRuleNextActionSchema = typeof TravelRuleNextActionSchema.infer

export const TravelRuleValidationErrorSchema = type({
  error_code: TravelRuleValidationErrorCodeSchema,
  message: 'string',
  next_actions: type(TravelRuleNextActionSchema)
    .array()
    .describe('A list of actions to be taken to fulfill information requirements.'),
}).describe('Travel rule validation failure and the actions required to correct it.')

export type TravelRuleValidationErrorSchema = typeof TravelRuleValidationErrorSchema.infer

export const WalletErrorSchema = type({ message: 'string', '+': 'reject' }).describe(
  'A wallet error response.',
)

export type WalletErrorSchema = typeof WalletErrorSchema.infer

export const TravelRuleErrorResponseSchema = type(TravelRuleValidationErrorSchema)
  .or(WalletErrorSchema)
  .describe('A wallet or travel rule validation error.')

export type TravelRuleErrorResponseSchema = typeof TravelRuleErrorResponseSchema.infer

export const UpdateWatchlistRequestSchema = type('unknown | unknown').describe(
  'Request format used for updating an existing watchlist with a set of assets and/or a name.',
)

export type UpdateWatchlistRequestSchema = typeof UpdateWatchlistRequestSchema.infer

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = type({
  travel_rule_info: TravelRuleInfoSchema,
}).describe('Travel rule information to associate with a whitelisted address.')

export type UpdateWhitelistedAddressTravelRuleInfoRequestSchema =
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema.infer

export const WalletFeeEstimateResponseSchema = type({
  'fee?': 'string',
  'network_fee?': 'string',
}).describe(
  'Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee.',
)

export type WalletFeeEstimateResponseSchema = typeof WalletFeeEstimateResponseSchema.infer

export const WatchlistSchema = type({
  account_id: type('string.uuid').describe('account ID'),
  'assets?': type(AssetsSchema)
    .array()
    .describe('the content of this watchlist, in the order as registered by the client'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: type('string.uuid').describe('watchlist id'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('user-defined watchlist name (up to 64 characters)'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'The watchlist API provides CRUD operation for the account\'s watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
)

export type WatchlistSchema = typeof WatchlistSchema.infer

export const WatchlistWithoutAssetSchema = type({
  account_id: type('string.uuid').describe('account ID'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: type('string.uuid').describe('watchlist id'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('user-defined watchlist name (up to 64 characters)'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  "The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name.\n",
)

export type WatchlistWithoutAssetSchema = typeof WatchlistWithoutAssetSchema.infer

export const WhitelistedAddressSchema = type({
  'address?': type('string').describe('The whitelisted address'),
  'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
  'chain?': type('string').describe('Underlying network this address represents'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp (RFC3339) of account creation.'),
  'id?': type('string').describe('Unique ID for whitelisted address'),
  'status?': type("'APPROVED' | 'PENDING'").describe(
    'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
  ),
  'travel_rule_info?': TravelRuleInfoSchema.describe(
    'Travel rule information associated with the whitelisted address.',
  ),
})

export type WhitelistedAddressSchema = typeof WhitelistedAddressSchema.infer

export const BicSchema = type('string')
  .and(/^[A-Z0-9]{11}$/)
  .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
  .describe('Business Identifier Code (BIC/SWIFT).')

export type BicSchema = typeof BicSchema.infer

export const CalendarDaySchema = type({
  core_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the core market session.'),
  core_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the core market session.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the calendar day.'),
  'lunch_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the lunch session.'),
  'lunch_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the lunch session.'),
  'post_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the after-hours session.'),
  'post_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the after-hours session.'),
  'pre_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the pre-market session.'),
  'pre_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the pre-market session.'),
  'settlement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The settlement date.'),
}).describe('A calendar day.')

export type CalendarDaySchema = typeof CalendarDaySchema.infer

export const MarketAcronymSchema = type('string').describe('The acronym of the market.')

export type MarketAcronymSchema = typeof MarketAcronymSchema.infer

export const MicSchema = type('string')
  .and(/^[A-Z0-9]{4}$/)
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe('Market identifier code (ISO 10383).')

export type MicSchema = typeof MicSchema.infer

export const MarketNameSchema = type('string').describe('The full name of the market.')

export type MarketNameSchema = typeof MarketNameSchema.infer

export const MarketTimezoneSchema = type('string').describe('The timezone of the market.')

export type MarketTimezoneSchema = typeof MarketTimezoneSchema.infer

export const PublicMarketSchema = type({
  acronym: MarketAcronymSchema,
  'bic?': BicSchema,
  'mic?': MicSchema,
  name: MarketNameSchema,
  timezone: MarketTimezoneSchema,
}).describe('A market.')

export type PublicMarketSchema = typeof PublicMarketSchema.infer

export const PhaseSchema = type("'closed' | 'pre' | 'core' | 'lunch' | 'post'")

export type PhaseSchema = typeof PhaseSchema.infer

export const ClockSchema = type({
  is_market_day: type('boolean').describe('Whether the clock is on a market day.'),
  market: PublicMarketSchema,
  next_market_close: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market close timestamp'),
  next_market_open: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market open timestamp'),
  phase: PhaseSchema,
  phase_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the current phase.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time on the clock.'),
})

export type ClockSchema = typeof ClockSchema.infer

export const ClockRespSchema = type({ clocks: type(ClockSchema).array() }).describe(
  'Clock response.',
)

export type ClockRespSchema = typeof ClockRespSchema.infer

export const LegacyCalendarDaySchema = type({
  close: type('string').describe('The time the market closes at on this date in HH:MM format.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date string in YYYY-MM-DD format.'),
  open: type('string').describe('The time the market opens at on this date in HH:MM format.'),
  session_close: type('string').describe(
    'The time the session closes at on this date in HHMM format.',
  ),
  session_open: type('string').describe(
    'The time the session opens at on this date in HHMM format.',
  ),
  settlement_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
  ),
}).describe('A calendar day.')

export type LegacyCalendarDaySchema = typeof LegacyCalendarDaySchema.infer

export const LegacyClockSchema = type({
  is_open: type('boolean').describe('Whether or not the market is open.'),
  next_close: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market close timestamp.'),
  next_open: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market open timestamp.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current timestamp.'),
})

export type LegacyClockSchema = typeof LegacyClockSchema.infer

export const LegacyPublicCalendarRespSchema = type(LegacyCalendarDaySchema).array()

export type LegacyPublicCalendarRespSchema = typeof LegacyPublicCalendarRespSchema.infer

export const MarketSchema = type
  .enumerated(
    'BMO',
    'BNYM',
    'BOATS',
    'CEUX',
    'CHIX',
    'HKEX',
    'IEX',
    'IEXG',
    'ISE',
    'LSE',
    'MTA',
    'MTAA',
    'NASDAQ',
    'NYSE',
    'OCEA',
    'OPRA',
    'OTC',
    'OTCM',
    'SIFMA',
    'TADAWUL',
    'XAMS',
    'XBRU',
    'XDUB',
    'XETR',
    'XETRA',
    'XHKG',
    'XLIS',
    'XLON',
    'XNAS',
    'XNYS',
    'XPAR',
    'XSAU',
  )
  .describe('The market identifier (MIC, BIC, or acronym).')

export type MarketSchema = typeof MarketSchema.infer

export const PublicCalendarRespSchema = type({
  calendar: type(CalendarDaySchema).array().describe('The market calendar.'),
  market: PublicMarketSchema,
}).describe('Calendar response.')

export type PublicCalendarRespSchema = typeof PublicCalendarRespSchema.infer
