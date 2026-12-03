import * as z from 'zod'

export const AadharNumberRequestPayloadSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
})

export type AadharNumberRequestPayloadSchema = z.infer<typeof AadharNumberRequestPayloadSchema>

export const AadharOtpGenerateRequestPayLoadSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
})

export type AadharOtpGenerateRequestPayLoadSchema = z.infer<
  typeof AadharOtpGenerateRequestPayLoadSchema
>

export const AuthAccountAadhaarBioRequestSchema = z.object({
  authType: z.enum(['FINGERSCAN', 'IRIS', 'OTP']).exactOptional(),
  bioType: z.string().exactOptional(),
  pid: z.string().exactOptional(),
  txnId: z.uuid().exactOptional(),
})

export type AuthAccountAadhaarBioRequestSchema = z.infer<typeof AuthAccountAadhaarBioRequestSchema>

export const AuthAccountAadhaarOTPRequestSchema = z.object({
  otp: z.string().regex(/^([1-9][0-9]*)$/),
  txnId: z.uuid(),
})

export type AuthAccountAadhaarOTPRequestSchema = z.infer<typeof AuthAccountAadhaarOTPRequestSchema>

export const AuthAccountMobileOTPRequestSchema = z.object({
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type AuthAccountMobileOTPRequestSchema = z.infer<typeof AuthAccountMobileOTPRequestSchema>

export const AuthAccountWithDemographicsRequestSchema = z.object({
  gender: z
    .string()
    .regex(/^(M|F|O|U)$/)
    .exactOptional(),
  name: z.string().exactOptional(),
  txnId: z.uuid(),
  yearOfBirth: z
    .string()
    .regex(/^(\d{4})$/)
    .exactOptional(),
})

export type AuthAccountWithDemographicsRequestSchema = z.infer<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = z.object({
  authMethod: z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
  healthid: z.string().exactOptional(),
})

export type AuthInitRequestSchema = z.infer<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = z.object({ healthid: z.string().exactOptional() })

export type AuthMobileOTPRequestSchema = z.infer<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = z.object({
  gender: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  name: z.string().exactOptional(),
  token: z.string().exactOptional(),
  txnId: z.string(),
  yearOfBirth: z.string().exactOptional(),
})

export type AuthWithMobileTxnAndUserDataSchema = z.infer<typeof AuthWithMobileTxnAndUserDataSchema>

export const AuthWithPasswordRequestSchema = z.object({ password: z.string(), txnId: z.uuid() })

export type AuthWithPasswordRequestSchema = z.infer<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  description: z.string().exactOptional(),
  linkageDate: z.iso.datetime({ offset: true }).exactOptional(),
  programName: z.string().exactOptional(),
  validity: z.iso.date().exactOptional(),
})

export type BenefitDTOSchema = z.infer<typeof BenefitDTOSchema>

type FileType = {
  absolute?: boolean
  absoluteFile?: FileType
  absolutePath?: string
  canonicalFile?: FileType
  canonicalPath?: string
  directory?: boolean
  file?: boolean
  freeSpace?: number
  hidden?: boolean
  name?: string
  parent?: string
  parentFile?: FileType
  path?: string
  totalSpace?: number
  usableSpace?: number
}

export const FileSchema: z.ZodType<FileType> = z.object({
  absolute: z.boolean().exactOptional(),
  absoluteFile: z.lazy(() => FileSchema).exactOptional(),
  absolutePath: z.string().exactOptional(),
  canonicalFile: z.lazy(() => FileSchema).exactOptional(),
  canonicalPath: z.string().exactOptional(),
  directory: z.boolean().exactOptional(),
  file: z.boolean().exactOptional(),
  freeSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hidden: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  parent: z.string().exactOptional(),
  parentFile: z.lazy(() => FileSchema).exactOptional(),
  path: z.string().exactOptional(),
  totalSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  usableSpace: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type FileSchema = z.infer<typeof FileSchema>

export const InputStreamSchema = z.object({})

export type InputStreamSchema = z.infer<typeof InputStreamSchema>

export const URISchema = z.object({
  absolute: z.boolean().exactOptional(),
  authority: z.string().exactOptional(),
  fragment: z.string().exactOptional(),
  host: z.string().exactOptional(),
  opaque: z.boolean().exactOptional(),
  path: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  query: z.string().exactOptional(),
  rawAuthority: z.string().exactOptional(),
  rawFragment: z.string().exactOptional(),
  rawPath: z.string().exactOptional(),
  rawQuery: z.string().exactOptional(),
  rawSchemeSpecificPart: z.string().exactOptional(),
  rawUserInfo: z.string().exactOptional(),
  scheme: z.string().exactOptional(),
  schemeSpecificPart: z.string().exactOptional(),
  userInfo: z.string().exactOptional(),
})

export type URISchema = z.infer<typeof URISchema>

export const URLSchema = z.object({
  authority: z.string().exactOptional(),
  content: z.object({}).exactOptional(),
  defaultPort: z.int32().exactOptional(),
  file: z.string().exactOptional(),
  host: z.string().exactOptional(),
  path: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  protocol: z.string().exactOptional(),
  query: z.string().exactOptional(),
  ref: z.string().exactOptional(),
  userInfo: z.string().exactOptional(),
})

export type URLSchema = z.infer<typeof URLSchema>

export const ByteArrayResourceSchema = z.object({
  byteArray: z
    .string()
    .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
    .exactOptional(),
  description: z.string().exactOptional(),
  file: FileSchema.exactOptional(),
  filename: z.string().exactOptional(),
  inputStream: InputStreamSchema.exactOptional(),
  open: z.boolean().exactOptional(),
  readable: z.boolean().exactOptional(),
  uri: URISchema.exactOptional(),
  url: URLSchema.exactOptional(),
})

export type ByteArrayResourceSchema = z.infer<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = z.object({
  mobileNumber: z.string().exactOptional(),
  txnId: z.uuid().exactOptional(),
})

export type CovinTxnResponseSchema = z.infer<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = z.object({
  address: z.string().exactOptional(),
  dayOfBirth: z
    .string()
    .regex(/^(0?[1-9]|[12][0-9]|3[01])$/)
    .exactOptional(),
  districtCode: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z
    .string()
    .regex(/^(M|F|O|U)$/)
    .exactOptional(),
  healthId: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  monthOfBirth: z
    .string()
    .regex(/^([1-9]|1[012])$/)
    .exactOptional(),
  name: z.string().exactOptional(),
  password: z.string().exactOptional(),
  pincode: z.int32().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  subdistrictCode: z.string().exactOptional(),
  token: z.string().exactOptional(),
  townCode: z.string().exactOptional(),
  txnId: z.string(),
  villageCode: z.string().exactOptional(),
  wardCode: z.string().exactOptional(),
  yearOfBirth: z
    .string()
    .regex(/^(\d{4})$/)
    .exactOptional(),
})

export type CreateAccountByVerifiedMobileRequestSchema = z.infer<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = z.object({
  authMethods: z
    .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
    .exactOptional(),
  dayOfBirth: z.string().exactOptional(),
  districtCode: z.string().exactOptional(),
  districtName: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  kycPhoto: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  monthOfBirth: z.string().exactOptional(),
  name: z.string().exactOptional(),
  new: z.boolean().exactOptional(),
  stateCode: z.string().exactOptional(),
  stateName: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
  token: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type CreateAccountJwtResponseSchema = z.infer<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = z.object({
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  password: z.string().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
  username: z.string().exactOptional(),
})

export type CreateAccountWithAadhaarOtpSchema = z.infer<typeof CreateAccountWithAadhaarOtpSchema>

export const CreateAccountWithPreVerifiedAadhaarSchema = z.object({
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  password: z.string().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type CreateAccountWithPreVerifiedAadhaarSchema = z.infer<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = z.object({
  aadharNumber: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  dateOfBirth: z.string().exactOptional(),
  gender: z
    .string()
    .regex(/^(M|F|T)$/)
    .exactOptional(),
  mobileNumber: z.string().exactOptional(),
  name: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHIdDemoAuthRequestSchema = z.infer<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = z.object({
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  mobileNumber: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHealthIdOptRequestSchema = z.infer<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  bioType: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  mobileNumber: z.string().exactOptional(),
  pid: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHidBiometricRequestSchema = z.infer<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = z.object({
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitDocType: z
    .enum([
      'VOTER_ID_CARD',
      'RATION_CARD',
      'PAN_CARD',
      'DRIVING_LICENSE',
      'PENSIONER_PHOTO_CARD',
      'KISSAN_PHOTO_PASSBOOK',
      'FREEDOM_FIGHTER_PHOTO_CARD',
      'CERTIFICATE_IDENTIFY',
      'DISABILITY_ID_CARD',
      'MNREGA_JOB_CARD',
      'BIRTH_CERTIFICATE',
      'MARRIAGE_CERTIFICATE',
      'OTHER_GOVERNMENT_ID',
      'ADOPTION_CERTIFICATE',
    ])
    .exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  dateOfBirth: z.string().exactOptional(),
  docNumber: z.string().exactOptional(),
  fileType: z.string().exactOptional(),
  gender: z
    .string()
    .regex(/^(M|F|T)$/)
    .exactOptional(),
  name: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
  uploadedDoc: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHidMobileRequestSchema = z.infer<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = z.object({
  aadharNumberOrUidToken: z.string().exactOptional(),
  autoGeneratedBenefitId: z.boolean().exactOptional(),
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  consentHealthId: z.boolean().exactOptional(),
  dateOfBirth: z.string().exactOptional(),
  gender: z
    .string()
    .regex(/^(M|F|T)$/)
    .exactOptional(),
  mobileNumber: z.string().exactOptional(),
  name: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type CreateHidNotifyBenefitRequestSchema = z.infer<
  typeof CreateHidNotifyBenefitRequestSchema
>

export const DistrictDTOSchema = z.object({
  code: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type DistrictDTOSchema = z.infer<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = z.object({
  mobile: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type GenerateMobileOTPForTxnRequestSchema = z.infer<
  typeof GenerateMobileOTPForTxnRequestSchema
>

export const GenerateMobileOTPRequestSchema = z.object({ mobile: z.string().exactOptional() })

export type GenerateMobileOTPRequestSchema = z.infer<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = z.object({
  hfrUid: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type HealthFacilityAuthenticationRequestSchema = z.infer<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = z.object({
  changePassword: z.boolean().exactOptional(),
  token: z.string().exactOptional(),
})

export type HealthFacilityAuthenticationResponseSchema = z.infer<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = z.object({
  hfrUid: z.string().exactOptional(),
  newPassword: z.string().exactOptional(),
  oldPassword: z.string().exactOptional(),
})

export type HealthFacilityChangedPasswordRequestSchema = z.infer<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = z.object({ hfrUid: z.string().exactOptional() })

export type HealthFacilityPasswordRequestSchema = z.infer<
  typeof HealthFacilityPasswordRequestSchema
>

export const HealthFacilityPasswordResponseSchema = z.object({
  password: z.string().exactOptional(),
})

export type HealthFacilityPasswordResponseSchema = z.infer<
  typeof HealthFacilityPasswordResponseSchema
>

export const HidBenefitDelinkRequestPayloadSchema = z.object({
  benefitName: z.string().exactOptional(),
  uidToken: z.string().exactOptional(),
})

export type HidBenefitDelinkRequestPayloadSchema = z.infer<
  typeof HidBenefitDelinkRequestPayloadSchema
>

export const HidBenefitLinkedRequestPayloadSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  uidToken: z.string().exactOptional(),
  validity: z.string().exactOptional(),
})

export type HidBenefitLinkedRequestPayloadSchema = z.infer<
  typeof HidBenefitLinkedRequestPayloadSchema
>

export const HidBenefitLinkedResponsePayloadSchema = z.object({
  benefitName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type HidBenefitLinkedResponsePayloadSchema = z.infer<
  typeof HidBenefitLinkedResponsePayloadSchema
>

export const HidBenefitNameSearchRequestSchema = z.object({
  benefitId: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
})

export type HidBenefitNameSearchRequestSchema = z.infer<typeof HidBenefitNameSearchRequestSchema>

export const HidBenefitRequestPayloadSchema = z.object({
  address: z.string().exactOptional(),
  authMethods: z
    .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
    .exactOptional(),
  benefitId: z.string().exactOptional(),
  dayOfBirth: z.string().exactOptional(),
  districtCode: z.string().exactOptional(),
  districtName: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  kycPhoto: z.string().exactOptional(),
  kycVerified: z.boolean().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  monthOfBirth: z.string().exactOptional(),
  name: z.string().exactOptional(),
  new: z.boolean().exactOptional(),
  pincode: z.string().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  stateName: z.string().exactOptional(),
  status: z.string().exactOptional(),
  subDistrictCode: z.string().exactOptional(),
  subdistrictName: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
  token: z.string().exactOptional(),
  townCode: z.string().exactOptional(),
  townName: z.string().exactOptional(),
  villageCode: z.string().exactOptional(),
  villageName: z.string().exactOptional(),
  wardCode: z.string().exactOptional(),
  wardName: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type HidBenefitRequestPayloadSchema = z.infer<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = z.object({
  benefitId: z.string().exactOptional(),
  benefitName: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
})

export type HidBenefitSearchResponsePayloadSchema = z.infer<
  typeof HidBenefitSearchResponsePayloadSchema
>

export const HidChangePasswordRequestPayloadSchema = z.object({
  newPassword: z.string().exactOptional(),
  oldPassword: z.string().exactOptional(),
})

export type HidChangePasswordRequestPayloadSchema = z.infer<
  typeof HidChangePasswordRequestPayloadSchema
>

export const HidOtpRequestPaylaodSchema = z.object({
  newPassword: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type HidOtpRequestPaylaodSchema = z.infer<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = z.object({
  healthIdNumber: z.string().exactOptional(),
})

export type HidStatusRequestPayloadSchema = z.infer<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = z.object({
  address: z.string().exactOptional(),
  dayOfBirth: z.string().exactOptional(),
  districtCode: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  monthOfBirth: z.string().exactOptional(),
  password: z.string().exactOptional(),
  pincode: z.int32().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  subdistrictCode: z.string().exactOptional(),
  townCode: z.string().exactOptional(),
  villageCode: z.string().exactOptional(),
  wardCode: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type HidUpdateAccountRequestSchema = z.infer<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = z.object({
  healthIdNumber: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
})

export type HidUpdateMobiletRequestSchema = z.infer<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = z.object({
  healthId: z.string().exactOptional(),
  password: z.string().exactOptional(),
})

export type JwtRequestSchema = z.infer<typeof JwtRequestSchema>

export const JwtResponseSchema = z.object({ token: z.string().exactOptional() })

export type JwtResponseSchema = z.infer<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = z.object({ token: z.string().exactOptional() })

export type MobileVerificationTokenSchema = z.infer<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = z.object({ txnId: z.string() })

export type ResendOTPRequestSchema = z.infer<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = z.object({
  body: z.object({}).exactOptional(),
  statusCode: z
    .enum([
      '100 CONTINUE',
      '101 SWITCHING_PROTOCOLS',
      '102 PROCESSING',
      '103 CHECKPOINT',
      '200 OK',
      '201 CREATED',
      '202 ACCEPTED',
      '203 NON_AUTHORITATIVE_INFORMATION',
      '204 NO_CONTENT',
      '205 RESET_CONTENT',
      '206 PARTIAL_CONTENT',
      '207 MULTI_STATUS',
      '208 ALREADY_REPORTED',
      '226 IM_USED',
      '300 MULTIPLE_CHOICES',
      '301 MOVED_PERMANENTLY',
      '302 FOUND',
      '302 MOVED_TEMPORARILY',
      '303 SEE_OTHER',
      '304 NOT_MODIFIED',
      '305 USE_PROXY',
      '307 TEMPORARY_REDIRECT',
      '308 PERMANENT_REDIRECT',
      '400 BAD_REQUEST',
      '401 UNAUTHORIZED',
      '402 PAYMENT_REQUIRED',
      '403 FORBIDDEN',
      '404 NOT_FOUND',
      '405 METHOD_NOT_ALLOWED',
      '406 NOT_ACCEPTABLE',
      '407 PROXY_AUTHENTICATION_REQUIRED',
      '408 REQUEST_TIMEOUT',
      '409 CONFLICT',
      '410 GONE',
      '411 LENGTH_REQUIRED',
      '412 PRECONDITION_FAILED',
      '413 PAYLOAD_TOO_LARGE',
      '413 REQUEST_ENTITY_TOO_LARGE',
      '414 URI_TOO_LONG',
      '414 REQUEST_URI_TOO_LONG',
      '415 UNSUPPORTED_MEDIA_TYPE',
      '416 REQUESTED_RANGE_NOT_SATISFIABLE',
      '417 EXPECTATION_FAILED',
      '418 I_AM_A_TEAPOT',
      '419 INSUFFICIENT_SPACE_ON_RESOURCE',
      '420 METHOD_FAILURE',
      '421 DESTINATION_LOCKED',
      '422 UNPROCESSABLE_ENTITY',
      '423 LOCKED',
      '424 FAILED_DEPENDENCY',
      '426 UPGRADE_REQUIRED',
      '428 PRECONDITION_REQUIRED',
      '429 TOO_MANY_REQUESTS',
      '431 REQUEST_HEADER_FIELDS_TOO_LARGE',
      '451 UNAVAILABLE_FOR_LEGAL_REASONS',
      '500 INTERNAL_SERVER_ERROR',
      '501 NOT_IMPLEMENTED',
      '502 BAD_GATEWAY',
      '503 SERVICE_UNAVAILABLE',
      '504 GATEWAY_TIMEOUT',
      '505 HTTP_VERSION_NOT_SUPPORTED',
      '506 VARIANT_ALSO_NEGOTIATES',
      '507 INSUFFICIENT_STORAGE',
      '508 LOOP_DETECTED',
      '509 BANDWIDTH_LIMIT_EXCEEDED',
      '510 NOT_EXTENDED',
      '511 NETWORK_AUTHENTICATION_REQUIRED',
    ])
    .exactOptional(),
  statusCodeValue: z.int32().exactOptional(),
})

export type ResponseEntitySchema = z.infer<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = z.object({
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
})

export type RetrieveHealthIdPayloadResponseSchema = z.infer<
  typeof RetrieveHealthIdPayloadResponseSchema
>

export const RetriveHealthIdMobilePayLoadSchema = z.object({
  dayOfBirth: z
    .string()
    .regex(/^(0?[1-9]|[12][0-9]|3[01])$/)
    .exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z
    .string()
    .regex(/^(M|F|O|U)$/)
    .exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  monthOfBirth: z
    .string()
    .regex(/^(0?[1-9]|1[012])$/)
    .exactOptional(),
  name: z.string().exactOptional(),
  otp: z.string().exactOptional(),
  txnId: z.string(),
  yearOfBirth: z
    .string()
    .regex(/^(\d{4})$/)
    .exactOptional(),
})

export type RetriveHealthIdMobilePayLoadSchema = z.infer<typeof RetriveHealthIdMobilePayLoadSchema>

export const SearchByHealthIdRequestSchema = z.object({ healthId: z.string().exactOptional() })

export type SearchByHealthIdRequestSchema = z.infer<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = z.object({
  gender: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  name: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type SearchByMobileRequestSchema = z.infer<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = z.object({
  authMethods: z
    .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
    .exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
})

export type SearchResponseSingleSchema = z.infer<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = z.object({
  code: z.string().exactOptional(),
  districts: z.array(DistrictDTOSchema).exactOptional(),
  name: z.string().exactOptional(),
})

export type StatesDTOSchema = z.infer<typeof StatesDTOSchema>

export const TagRequestSchema = z.object({
  healthId: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
})

export type TagRequestSchema = z.infer<typeof TagRequestSchema>

export const TxnResponseSchema = z.object({ txnId: z.uuid().exactOptional() })

export type TxnResponseSchema = z.infer<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = z.object({
  address: z.string().exactOptional(),
  dayOfBirth: z.string().exactOptional(),
  districtCode: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  monthOfBirth: z.string().exactOptional(),
  password: z.string().exactOptional(),
  pincode: z.int32().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  subdistrictCode: z.string().exactOptional(),
  townCode: z.string().exactOptional(),
  villageCode: z.string().exactOptional(),
  wardCode: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type UpdateAccountRequestSchema = z.infer<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = z.object({
  address: z.string().exactOptional(),
  authMethods: z
    .array(z.enum(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']))
    .exactOptional(),
  dayOfBirth: z.string().exactOptional(),
  districtCode: z.string().exactOptional(),
  districtName: z.string().exactOptional(),
  email: z.string().exactOptional(),
  firstName: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  healthId: z.string().exactOptional(),
  healthIdNumber: z.string().exactOptional(),
  kycPhoto: z.string().exactOptional(),
  kycVerified: z.boolean().exactOptional(),
  lastName: z.string().exactOptional(),
  middleName: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
  monthOfBirth: z.string().exactOptional(),
  name: z.string().exactOptional(),
  new: z.boolean().exactOptional(),
  pincode: z.string().exactOptional(),
  profilePhoto: z.string().exactOptional(),
  stateCode: z.string().exactOptional(),
  stateName: z.string().exactOptional(),
  subDistrictCode: z.string().exactOptional(),
  subdistrictName: z.string().exactOptional(),
  tags: z.record(z.string(), z.string()).exactOptional(),
  townCode: z.string().exactOptional(),
  townName: z.string().exactOptional(),
  villageCode: z.string().exactOptional(),
  villageName: z.string().exactOptional(),
  wardCode: z.string().exactOptional(),
  wardName: z.string().exactOptional(),
  yearOfBirth: z.string().exactOptional(),
})

export type UserDTOSchema = z.infer<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = z.object({ authToken: z.string().exactOptional() })

export type ValidateTokenRequestSchema = z.infer<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = z.object({
  otp: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type VerifyAadhaarOtpSchema = z.infer<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = z.object({
  aadhaar: z
    .string()
    .regex(/^(\d{12}|\d{16})*$/)
    .exactOptional(),
  bioType: z.string().exactOptional(),
  pid: z.string().exactOptional(),
  restrictions: z.string().exactOptional(),
})

export type VerifyAadhaarWithBioSchema = z.infer<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = z.object({
  otp: z.string().exactOptional(),
  txnId: z.string().exactOptional(),
})

export type VerifyMobileRequestSchema = z.infer<typeof VerifyMobileRequestSchema>
