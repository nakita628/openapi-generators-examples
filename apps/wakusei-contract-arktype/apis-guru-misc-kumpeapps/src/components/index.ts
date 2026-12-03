import { type } from 'arktype'

export const _403Schema = type({ 'error?': 'string', 'success?': 'boolean' }).describe(
  'Access Denied',
)

export type _403Schema = typeof _403Schema.infer

export const _405Schema = type({ 'error?': 'string', 'success?': 'number.integer' }).describe(
  'API Access Denied',
)

export type _405Schema = typeof _405Schema.infer

export const _412Schema = type({ 'error?': 'string', 'success?': 'number.integer' }).describe(
  'API Key invalid',
)

export type _412Schema = typeof _412Schema.infer

export const _449Schema = type({ 'message?': 'string', 'success?': 'boolean' }).describe(
  'OTP Required is configured for this User. Retry login with OTP',
)

export type _449Schema = typeof _449Schema.infer

export const _201ShareSchema = type({ 'auth_link?': 'string', 'success?': 'boolean' })

export type _201ShareSchema = typeof _201ShareSchema.infer

export const AddUserResponseSchema = type({
  'added?': 'string',
  'aff_added?': 'string',
  'aff_id?': 'string',
  'aff_payout_type?': 'string',
  'avatar?': 'string',
  'city?': 'string',
  'comment?': 'string',
  'country?': 'string',
  'disable_lock_until?': 'string',
  'email?': 'string',
  'i_agree?': 'string',
  'is_affiliate?': 'string',
  'is_locked?': 'string',
  'lang?': 'string',
  'last_login?': 'string',
  'login?': 'string',
  'name_f?': 'string',
  'name_l?': 'string',
  'pass?': 'string',
  'pass_dattm?': 'string',
  'phone?': 'string',
  'pin?': 'string',
  'plain_password?': 'string',
  'remember_key?': 'string',
  'remote_addr?': 'string',
  'require_consent?': 'string',
  'reseller_id?': 'string',
  'saved_form_id?': 'string',
  'state?': 'string',
  'status?': 'string',
  'street?': 'string',
  'street2?': 'string',
  'subusers_parent_id?': 'string',
  'tax_id?': 'string',
  'unsubscribed?': 'string',
  'user_agent?': 'string',
  'user_id?': 'number.integer',
  'zip?': 'string',
}).describe('add user')

export type AddUserResponseSchema = typeof AddUserResponseSchema.infer

export const AllowanceAllowanceTransactionSchema = type({
  'amount?': 'number.integer',
  'date?': 'string',
  'transactionDescription?': 'string',
  'transactionId?': 'number.integer',
  'transactionType?': 'string',
  'userId?': 'number.integer',
})

export type AllowanceAllowanceTransactionSchema = typeof AllowanceAllowanceTransactionSchema.infer

export const AllowanceSchema = type({
  'allowanceTransaction?': type(AllowanceAllowanceTransactionSchema).array(),
  'balance?': 'number.integer',
  'id?': 'number.integer',
  'lastUpdated?': 'string',
  'success?': 'number.integer',
}).describe('Allowance')

export type AllowanceSchema = typeof AllowanceSchema.infer

export const UserSchema = type({
  'email?': 'string',
  'emoji?': 'string',
  'enableAllowance?': 'boolean',
  'enableBehaviorChart?': 'boolean',
  'enableChores?': 'boolean',
  'enableNoAds?': 'boolean',
  'enableObjectDetection?': 'boolean',
  'enableTmdb?': 'boolean',
  'firstName?': 'string',
  'homeId?': 'number.integer',
  'isActive?': 'boolean',
  'isAdmin?': 'boolean',
  'isBanned?': 'boolean',
  'isChild?': 'boolean',
  'isDisabled?': 'boolean',
  'isLocked?': 'boolean',
  'isMaster?': 'boolean',
  'lastName?': 'string',
  'masterId?': 'number.integer',
  'pushAllowance?': 'boolean',
  'pushAllowanceNew?': 'boolean',
  'pushChores?': 'boolean',
  'pushChoresNew?': 'boolean',
  'pushChoresReminders?': 'boolean',
  'tmdbKey?': 'string',
  'userId?': 'number.integer',
  'username?': 'string',
  'weeklyAllowance?': 'number.integer',
}).describe('user')

export type UserSchema = typeof UserSchema.infer

export const AuthenticationSchema = type({
  'apiKey?': 'string',
  'success?': 'number.integer',
  'user?': UserSchema,
}).describe('authentication')

export type AuthenticationSchema = typeof AuthenticationSchema.infer

export const ChoreSchema = type({
  'aiIcon?': 'string',
  'altitude?': 'number.integer',
  'blockDash?': 'boolean',
  'choreDescription?': 'string',
  'choreName?': 'string',
  'choreNumber?': 'number.integer',
  'day?': 'string',
  'extraAllowance?': 'number.integer',
  'idChoreList?': 'number.integer',
  'isCalendar?': 'boolean',
  'kid?': 'string',
  'latitude?': 'number.integer',
  'longitude?': 'number.integer',
  'nfcTag?': 'string',
  'notes?': 'string',
  'oneTime?': 'boolean',
  'optional?': 'boolean',
  'reassignable?': 'boolean',
  'reassigned?': 'boolean',
  'requireObjectDetection?': 'string',
  'startDate?': 'string',
  'status?': 'string',
  'stolen?': 'boolean',
  'stolenBy?': 'string',
  'updated?': 'string',
  'updatedBy?': 'string',
}).describe('chore')

export type ChoreSchema = typeof ChoreSchema.infer

export const ChorelistSchema = type({
  'chore?': type(ChoreSchema).array(),
  'success?': 'number.integer',
}).describe('chorelist')

export type ChorelistSchema = typeof ChorelistSchema.infer

export const InlineResponse201Schema = type({ app_key: 'string', 'success?': 'boolean' })

export type InlineResponse201Schema = typeof InlineResponse201Schema.infer

export const InlineResponse2011Schema = type({ 'auth_key?': 'string', 'success?': 'boolean' })

export type InlineResponse2011Schema = typeof InlineResponse2011Schema.infer

export const InlineResponse202Schema = type({ 'success?': 'boolean' })

export type InlineResponse202Schema = typeof InlineResponse202Schema.infer

export const InvalidateApiKeySchema = type({
  'message?': 'string',
  'success?': 'number.integer',
}).describe('invalidate api key')

export type InvalidateApiKeySchema = typeof InvalidateApiKeySchema.infer

export const NodataSchema = type({ 'error?': 'string', 'status?': 'number.integer' }).describe(
  'nodata',
)

export type NodataSchema = typeof NodataSchema.infer

export const SuccessSchema = type({ 'message?': 'string', 'success?': 'boolean' }).describe(
  'Success',
)

export type SuccessSchema = typeof SuccessSchema.infer

export const UserlistSchema = type({
  'success?': 'boolean',
  'user?': type(UserSchema).array(),
}).describe('userlist')

export type UserlistSchema = typeof UserlistSchema.infer

export const WishSchema = type({
  'description?': 'string',
  'id?': 'number.integer',
  'link?': 'string',
  'master_id?': 'number.integer',
  'priority?': 'number.integer',
  'title?': 'string',
  'user_id?': 'number.integer',
})

export type WishSchema = typeof WishSchema.infer

export const WishlistSchema = type({
  'success?': 'boolean',
  'wish?': type(WishSchema).array(),
}).describe('Allowance')

export type WishlistSchema = typeof WishlistSchema.infer
