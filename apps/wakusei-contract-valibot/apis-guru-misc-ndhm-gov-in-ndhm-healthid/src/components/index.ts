import * as v from 'valibot'

export const AadharNumberRequestPayloadSchema = v.partial(
  v.object({ aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)) }),
)

export type AadharNumberRequestPayloadSchema = v.InferOutput<
  typeof AadharNumberRequestPayloadSchema
>

export const AadharOtpGenerateRequestPayLoadSchema = v.partial(
  v.object({ aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)) }),
)

export type AadharOtpGenerateRequestPayLoadSchema = v.InferOutput<
  typeof AadharOtpGenerateRequestPayLoadSchema
>

export const AuthAccountAadhaarBioRequestSchema = v.partial(
  v.object({
    authType: v.picklist(['FINGERSCAN', 'IRIS', 'OTP']),
    bioType: v.string(),
    pid: v.string(),
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type AuthAccountAadhaarBioRequestSchema = v.InferOutput<
  typeof AuthAccountAadhaarBioRequestSchema
>

export const AuthAccountAadhaarOTPRequestSchema = v.object({
  otp: v.pipe(v.string(), v.regex(/^([1-9][0-9]*)$/)),
  txnId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type AuthAccountAadhaarOTPRequestSchema = v.InferOutput<
  typeof AuthAccountAadhaarOTPRequestSchema
>

export const AuthAccountMobileOTPRequestSchema = v.partial(
  v.object({ otp: v.string(), txnId: v.string() }),
)

export type AuthAccountMobileOTPRequestSchema = v.InferOutput<
  typeof AuthAccountMobileOTPRequestSchema
>

export const AuthAccountWithDemographicsRequestSchema = v.object({
  gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
  name: v.optional(v.string()),
  txnId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
})

export type AuthAccountWithDemographicsRequestSchema = v.InferOutput<
  typeof AuthAccountWithDemographicsRequestSchema
>

export const AuthInitRequestSchema = v.object({
  authMethod: v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
  healthid: v.optional(v.string()),
})

export type AuthInitRequestSchema = v.InferOutput<typeof AuthInitRequestSchema>

export const AuthMobileOTPRequestSchema = v.partial(v.object({ healthid: v.string() }))

export type AuthMobileOTPRequestSchema = v.InferOutput<typeof AuthMobileOTPRequestSchema>

export const AuthWithMobileTxnAndUserDataSchema = v.object({
  gender: v.optional(v.string()),
  healthId: v.optional(v.string()),
  name: v.optional(v.string()),
  token: v.optional(v.string()),
  txnId: v.string(),
  yearOfBirth: v.optional(v.string()),
})

export type AuthWithMobileTxnAndUserDataSchema = v.InferOutput<
  typeof AuthWithMobileTxnAndUserDataSchema
>

export const AuthWithPasswordRequestSchema = v.object({
  password: v.string(),
  txnId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type AuthWithPasswordRequestSchema = v.InferOutput<typeof AuthWithPasswordRequestSchema>

export const BenefitDTOSchema = v.partial(
  v.object({
    benefitId: v.string(),
    benefitName: v.string(),
    description: v.string(),
    linkageDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    programName: v.string(),
    validity: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type BenefitDTOSchema = v.InferOutput<typeof BenefitDTOSchema>

type FileType = {
  absolute?: boolean | undefined
  absoluteFile?: FileType | undefined
  absolutePath?: string | undefined
  canonicalFile?: FileType | undefined
  canonicalPath?: string | undefined
  directory?: boolean | undefined
  file?: boolean | undefined
  freeSpace?: number | undefined
  hidden?: boolean | undefined
  name?: string | undefined
  parent?: string | undefined
  parentFile?: FileType | undefined
  path?: string | undefined
  totalSpace?: number | undefined
  usableSpace?: number | undefined
}

export const FileSchema: v.GenericSchema<FileType> = v.partial(
  v.object({
    absolute: v.boolean(),
    absoluteFile: v.lazy(() => FileSchema),
    absolutePath: v.string(),
    canonicalFile: v.lazy(() => FileSchema),
    canonicalPath: v.string(),
    directory: v.boolean(),
    file: v.boolean(),
    freeSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    hidden: v.boolean(),
    name: v.string(),
    parent: v.string(),
    parentFile: v.lazy(() => FileSchema),
    path: v.string(),
    totalSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    usableSpace: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type FileSchema = v.InferOutput<typeof FileSchema>

export const InputStreamSchema = v.object({})

export type InputStreamSchema = v.InferOutput<typeof InputStreamSchema>

export const URISchema = v.partial(
  v.object({
    absolute: v.boolean(),
    authority: v.string(),
    fragment: v.string(),
    host: v.string(),
    opaque: v.boolean(),
    path: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    query: v.string(),
    rawAuthority: v.string(),
    rawFragment: v.string(),
    rawPath: v.string(),
    rawQuery: v.string(),
    rawSchemeSpecificPart: v.string(),
    rawUserInfo: v.string(),
    scheme: v.string(),
    schemeSpecificPart: v.string(),
    userInfo: v.string(),
  }),
)

export type URISchema = v.InferOutput<typeof URISchema>

export const URLSchema = v.partial(
  v.object({
    authority: v.string(),
    content: v.partial(v.object({})),
    defaultPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    file: v.string(),
    host: v.string(),
    path: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    protocol: v.string(),
    query: v.string(),
    ref: v.string(),
    userInfo: v.string(),
  }),
)

export type URLSchema = v.InferOutput<typeof URLSchema>

export const ByteArrayResourceSchema = v.partial(
  v.object({
    byteArray: v.pipe(
      v.string(),
      v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
    ),
    description: v.string(),
    file: FileSchema,
    filename: v.string(),
    inputStream: InputStreamSchema,
    open: v.boolean(),
    readable: v.boolean(),
    uri: URISchema,
    url: URLSchema,
  }),
)

export type ByteArrayResourceSchema = v.InferOutput<typeof ByteArrayResourceSchema>

export const CovinTxnResponseSchema = v.partial(
  v.object({
    mobileNumber: v.string(),
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type CovinTxnResponseSchema = v.InferOutput<typeof CovinTxnResponseSchema>

export const CreateAccountByVerifiedMobileRequestSchema = v.object({
  address: v.optional(v.string()),
  dayOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|[12][0-9]|3[01])$/))),
  districtCode: v.optional(v.string()),
  email: v.optional(v.string()),
  firstName: v.optional(v.string()),
  gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
  healthId: v.optional(v.string()),
  lastName: v.optional(v.string()),
  middleName: v.optional(v.string()),
  monthOfBirth: v.optional(v.pipe(v.string(), v.regex(/^([1-9]|1[012])$/))),
  name: v.optional(v.string()),
  password: v.optional(v.string()),
  pincode: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  profilePhoto: v.optional(v.string()),
  restrictions: v.optional(v.string()),
  stateCode: v.optional(v.string()),
  subdistrictCode: v.optional(v.string()),
  token: v.optional(v.string()),
  townCode: v.optional(v.string()),
  txnId: v.string(),
  villageCode: v.optional(v.string()),
  wardCode: v.optional(v.string()),
  yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
})

export type CreateAccountByVerifiedMobileRequestSchema = v.InferOutput<
  typeof CreateAccountByVerifiedMobileRequestSchema
>

export const CreateAccountJwtResponseSchema = v.partial(
  v.object({
    authMethods: v.array(
      v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
    dayOfBirth: v.string(),
    districtCode: v.string(),
    districtName: v.string(),
    email: v.string(),
    firstName: v.string(),
    gender: v.string(),
    healthId: v.string(),
    healthIdNumber: v.string(),
    kycPhoto: v.string(),
    lastName: v.string(),
    middleName: v.string(),
    mobile: v.string(),
    monthOfBirth: v.string(),
    name: v.string(),
    new: v.boolean(),
    stateCode: v.string(),
    stateName: v.string(),
    tags: v.record(v.string(), v.string()),
    token: v.string(),
    yearOfBirth: v.string(),
  }),
)

export type CreateAccountJwtResponseSchema = v.InferOutput<typeof CreateAccountJwtResponseSchema>

export const CreateAccountWithAadhaarOtpSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    middleName: v.string(),
    mobile: v.string(),
    otp: v.string(),
    password: v.string(),
    profilePhoto: v.string(),
    restrictions: v.string(),
    txnId: v.string(),
    username: v.string(),
  }),
)

export type CreateAccountWithAadhaarOtpSchema = v.InferOutput<
  typeof CreateAccountWithAadhaarOtpSchema
>

export const CreateAccountWithPreVerifiedAadhaarSchema = v.partial(
  v.object({
    email: v.string(),
    firstName: v.string(),
    healthId: v.string(),
    lastName: v.string(),
    middleName: v.string(),
    password: v.string(),
    profilePhoto: v.string(),
    txnId: v.string(),
  }),
)

export type CreateAccountWithPreVerifiedAadhaarSchema = v.InferOutput<
  typeof CreateAccountWithPreVerifiedAadhaarSchema
>

export const CreateHIdDemoAuthRequestSchema = v.partial(
  v.object({
    aadharNumber: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
    autoGeneratedBenefitId: v.boolean(),
    benefitId: v.string(),
    benefitName: v.string(),
    consentHealthId: v.boolean(),
    dateOfBirth: v.string(),
    gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
    mobileNumber: v.string(),
    name: v.string(),
    validity: v.string(),
  }),
)

export type CreateHIdDemoAuthRequestSchema = v.InferOutput<typeof CreateHIdDemoAuthRequestSchema>

export const CreateHealthIdOptRequestSchema = v.partial(
  v.object({
    autoGeneratedBenefitId: v.boolean(),
    benefitId: v.string(),
    benefitName: v.string(),
    consentHealthId: v.boolean(),
    mobileNumber: v.string(),
    otp: v.string(),
    txnId: v.string(),
    validity: v.string(),
  }),
)

export type CreateHealthIdOptRequestSchema = v.InferOutput<typeof CreateHealthIdOptRequestSchema>

export const CreateHidBiometricRequestSchema = v.partial(
  v.object({
    aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
    autoGeneratedBenefitId: v.boolean(),
    benefitId: v.string(),
    benefitName: v.string(),
    bioType: v.string(),
    consentHealthId: v.boolean(),
    mobileNumber: v.string(),
    pid: v.string(),
    validity: v.string(),
  }),
)

export type CreateHidBiometricRequestSchema = v.InferOutput<typeof CreateHidBiometricRequestSchema>

export const CreateHidMobileRequestSchema = v.partial(
  v.object({
    autoGeneratedBenefitId: v.boolean(),
    benefitDocType: v.picklist([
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
    ]),
    benefitId: v.string(),
    benefitName: v.string(),
    consentHealthId: v.boolean(),
    dateOfBirth: v.string(),
    docNumber: v.string(),
    fileType: v.string(),
    gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
    name: v.string(),
    otp: v.string(),
    txnId: v.string(),
    uploadedDoc: v.string(),
    validity: v.string(),
  }),
)

export type CreateHidMobileRequestSchema = v.InferOutput<typeof CreateHidMobileRequestSchema>

export const CreateHidNotifyBenefitRequestSchema = v.partial(
  v.object({
    aadharNumberOrUidToken: v.string(),
    autoGeneratedBenefitId: v.boolean(),
    benefitId: v.string(),
    benefitName: v.string(),
    consentHealthId: v.boolean(),
    dateOfBirth: v.string(),
    gender: v.pipe(v.string(), v.regex(/^(M|F|T)$/)),
    mobileNumber: v.string(),
    name: v.string(),
    stateCode: v.string(),
    validity: v.string(),
  }),
)

export type CreateHidNotifyBenefitRequestSchema = v.InferOutput<
  typeof CreateHidNotifyBenefitRequestSchema
>

export const DistrictDTOSchema = v.partial(v.object({ code: v.string(), name: v.string() }))

export type DistrictDTOSchema = v.InferOutput<typeof DistrictDTOSchema>

export const GenerateMobileOTPForTxnRequestSchema = v.partial(
  v.object({ mobile: v.string(), txnId: v.string() }),
)

export type GenerateMobileOTPForTxnRequestSchema = v.InferOutput<
  typeof GenerateMobileOTPForTxnRequestSchema
>

export const GenerateMobileOTPRequestSchema = v.partial(v.object({ mobile: v.string() }))

export type GenerateMobileOTPRequestSchema = v.InferOutput<typeof GenerateMobileOTPRequestSchema>

export const HealthFacilityAuthenticationRequestSchema = v.partial(
  v.object({ hfrUid: v.string(), password: v.string() }),
)

export type HealthFacilityAuthenticationRequestSchema = v.InferOutput<
  typeof HealthFacilityAuthenticationRequestSchema
>

export const HealthFacilityAuthenticationResponseSchema = v.partial(
  v.object({ changePassword: v.boolean(), token: v.string() }),
)

export type HealthFacilityAuthenticationResponseSchema = v.InferOutput<
  typeof HealthFacilityAuthenticationResponseSchema
>

export const HealthFacilityChangedPasswordRequestSchema = v.partial(
  v.object({ hfrUid: v.string(), newPassword: v.string(), oldPassword: v.string() }),
)

export type HealthFacilityChangedPasswordRequestSchema = v.InferOutput<
  typeof HealthFacilityChangedPasswordRequestSchema
>

export const HealthFacilityPasswordRequestSchema = v.partial(v.object({ hfrUid: v.string() }))

export type HealthFacilityPasswordRequestSchema = v.InferOutput<
  typeof HealthFacilityPasswordRequestSchema
>

export const HealthFacilityPasswordResponseSchema = v.partial(v.object({ password: v.string() }))

export type HealthFacilityPasswordResponseSchema = v.InferOutput<
  typeof HealthFacilityPasswordResponseSchema
>

export const HidBenefitDelinkRequestPayloadSchema = v.partial(
  v.object({ benefitName: v.string(), uidToken: v.string() }),
)

export type HidBenefitDelinkRequestPayloadSchema = v.InferOutput<
  typeof HidBenefitDelinkRequestPayloadSchema
>

export const HidBenefitLinkedRequestPayloadSchema = v.partial(
  v.object({
    benefitId: v.string(),
    benefitName: v.string(),
    stateCode: v.string(),
    uidToken: v.string(),
    validity: v.string(),
  }),
)

export type HidBenefitLinkedRequestPayloadSchema = v.InferOutput<
  typeof HidBenefitLinkedRequestPayloadSchema
>

export const HidBenefitLinkedResponsePayloadSchema = v.partial(
  v.object({ benefitName: v.string(), healthId: v.string(), status: v.string() }),
)

export type HidBenefitLinkedResponsePayloadSchema = v.InferOutput<
  typeof HidBenefitLinkedResponsePayloadSchema
>

export const HidBenefitNameSearchRequestSchema = v.partial(
  v.object({ benefitId: v.string(), healthId: v.string() }),
)

export type HidBenefitNameSearchRequestSchema = v.InferOutput<
  typeof HidBenefitNameSearchRequestSchema
>

export const HidBenefitRequestPayloadSchema = v.partial(
  v.object({
    address: v.string(),
    authMethods: v.array(
      v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
    benefitId: v.string(),
    dayOfBirth: v.string(),
    districtCode: v.string(),
    districtName: v.string(),
    email: v.string(),
    firstName: v.string(),
    gender: v.string(),
    healthId: v.string(),
    healthIdNumber: v.string(),
    kycPhoto: v.string(),
    kycVerified: v.boolean(),
    lastName: v.string(),
    middleName: v.string(),
    mobile: v.string(),
    monthOfBirth: v.string(),
    name: v.string(),
    new: v.boolean(),
    pincode: v.string(),
    profilePhoto: v.string(),
    stateCode: v.string(),
    stateName: v.string(),
    status: v.string(),
    subDistrictCode: v.string(),
    subdistrictName: v.string(),
    tags: v.record(v.string(), v.string()),
    token: v.string(),
    townCode: v.string(),
    townName: v.string(),
    villageCode: v.string(),
    villageName: v.string(),
    wardCode: v.string(),
    wardName: v.string(),
    yearOfBirth: v.string(),
  }),
)

export type HidBenefitRequestPayloadSchema = v.InferOutput<typeof HidBenefitRequestPayloadSchema>

export const HidBenefitSearchResponsePayloadSchema = v.partial(
  v.object({
    benefitId: v.string(),
    benefitName: v.string(),
    healthIdNumber: v.string(),
    stateCode: v.string(),
  }),
)

export type HidBenefitSearchResponsePayloadSchema = v.InferOutput<
  typeof HidBenefitSearchResponsePayloadSchema
>

export const HidChangePasswordRequestPayloadSchema = v.partial(
  v.object({ newPassword: v.string(), oldPassword: v.string() }),
)

export type HidChangePasswordRequestPayloadSchema = v.InferOutput<
  typeof HidChangePasswordRequestPayloadSchema
>

export const HidOtpRequestPaylaodSchema = v.partial(
  v.object({ newPassword: v.string(), otp: v.string(), txnId: v.string() }),
)

export type HidOtpRequestPaylaodSchema = v.InferOutput<typeof HidOtpRequestPaylaodSchema>

export const HidStatusRequestPayloadSchema = v.partial(v.object({ healthIdNumber: v.string() }))

export type HidStatusRequestPayloadSchema = v.InferOutput<typeof HidStatusRequestPayloadSchema>

export const HidUpdateAccountRequestSchema = v.partial(
  v.object({
    address: v.string(),
    dayOfBirth: v.string(),
    districtCode: v.string(),
    email: v.string(),
    firstName: v.string(),
    healthId: v.string(),
    healthIdNumber: v.string(),
    lastName: v.string(),
    middleName: v.string(),
    monthOfBirth: v.string(),
    password: v.string(),
    pincode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    profilePhoto: v.string(),
    stateCode: v.string(),
    subdistrictCode: v.string(),
    townCode: v.string(),
    villageCode: v.string(),
    wardCode: v.string(),
    yearOfBirth: v.string(),
  }),
)

export type HidUpdateAccountRequestSchema = v.InferOutput<typeof HidUpdateAccountRequestSchema>

export const HidUpdateMobiletRequestSchema = v.partial(
  v.object({ healthIdNumber: v.string(), mobile: v.string() }),
)

export type HidUpdateMobiletRequestSchema = v.InferOutput<typeof HidUpdateMobiletRequestSchema>

export const JwtRequestSchema = v.partial(v.object({ healthId: v.string(), password: v.string() }))

export type JwtRequestSchema = v.InferOutput<typeof JwtRequestSchema>

export const JwtResponseSchema = v.partial(v.object({ token: v.string() }))

export type JwtResponseSchema = v.InferOutput<typeof JwtResponseSchema>

export const MobileVerificationTokenSchema = v.partial(v.object({ token: v.string() }))

export type MobileVerificationTokenSchema = v.InferOutput<typeof MobileVerificationTokenSchema>

export const ResendOTPRequestSchema = v.object({ txnId: v.string() })

export type ResendOTPRequestSchema = v.InferOutput<typeof ResendOTPRequestSchema>

export const ResponseEntitySchema = v.partial(
  v.object({
    body: v.partial(v.object({})),
    statusCode: v.picklist([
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
    ]),
    statusCodeValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type ResponseEntitySchema = v.InferOutput<typeof ResponseEntitySchema>

export const RetrieveHealthIdPayloadResponseSchema = v.partial(
  v.object({ healthId: v.string(), healthIdNumber: v.string() }),
)

export type RetrieveHealthIdPayloadResponseSchema = v.InferOutput<
  typeof RetrieveHealthIdPayloadResponseSchema
>

export const RetriveHealthIdMobilePayLoadSchema = v.object({
  dayOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|[12][0-9]|3[01])$/))),
  firstName: v.optional(v.string()),
  gender: v.optional(v.pipe(v.string(), v.regex(/^(M|F|O|U)$/))),
  lastName: v.optional(v.string()),
  middleName: v.optional(v.string()),
  monthOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(0?[1-9]|1[012])$/))),
  name: v.optional(v.string()),
  otp: v.optional(v.string()),
  txnId: v.string(),
  yearOfBirth: v.optional(v.pipe(v.string(), v.regex(/^(\d{4})$/))),
})

export type RetriveHealthIdMobilePayLoadSchema = v.InferOutput<
  typeof RetriveHealthIdMobilePayLoadSchema
>

export const SearchByHealthIdRequestSchema = v.partial(v.object({ healthId: v.string() }))

export type SearchByHealthIdRequestSchema = v.InferOutput<typeof SearchByHealthIdRequestSchema>

export const SearchByMobileRequestSchema = v.partial(
  v.object({ gender: v.string(), mobile: v.string(), name: v.string(), yearOfBirth: v.string() }),
)

export type SearchByMobileRequestSchema = v.InferOutput<typeof SearchByMobileRequestSchema>

export const SearchResponseSingleSchema = v.partial(
  v.object({
    authMethods: v.array(
      v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
    healthId: v.string(),
    healthIdNumber: v.string(),
    name: v.string(),
    tags: v.record(v.string(), v.string()),
  }),
)

export type SearchResponseSingleSchema = v.InferOutput<typeof SearchResponseSingleSchema>

export const StatesDTOSchema = v.partial(
  v.object({ code: v.string(), districts: v.array(DistrictDTOSchema), name: v.string() }),
)

export type StatesDTOSchema = v.InferOutput<typeof StatesDTOSchema>

export const TagRequestSchema = v.partial(
  v.object({ healthId: v.string(), tags: v.record(v.string(), v.string()) }),
)

export type TagRequestSchema = v.InferOutput<typeof TagRequestSchema>

export const TxnResponseSchema = v.partial(
  v.object({
    txnId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type TxnResponseSchema = v.InferOutput<typeof TxnResponseSchema>

export const UpdateAccountRequestSchema = v.partial(
  v.object({
    address: v.string(),
    dayOfBirth: v.string(),
    districtCode: v.string(),
    email: v.string(),
    firstName: v.string(),
    healthId: v.string(),
    lastName: v.string(),
    middleName: v.string(),
    monthOfBirth: v.string(),
    password: v.string(),
    pincode: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    profilePhoto: v.string(),
    stateCode: v.string(),
    subdistrictCode: v.string(),
    townCode: v.string(),
    villageCode: v.string(),
    wardCode: v.string(),
    yearOfBirth: v.string(),
  }),
)

export type UpdateAccountRequestSchema = v.InferOutput<typeof UpdateAccountRequestSchema>

export const UserDTOSchema = v.partial(
  v.object({
    address: v.string(),
    authMethods: v.array(
      v.picklist(['AADHAAR_OTP', 'MOBILE_OTP', 'PASSWORD', 'DEMOGRAPHICS', 'AADHAAR_BIO']),
    ),
    dayOfBirth: v.string(),
    districtCode: v.string(),
    districtName: v.string(),
    email: v.string(),
    firstName: v.string(),
    gender: v.string(),
    healthId: v.string(),
    healthIdNumber: v.string(),
    kycPhoto: v.string(),
    kycVerified: v.boolean(),
    lastName: v.string(),
    middleName: v.string(),
    mobile: v.string(),
    monthOfBirth: v.string(),
    name: v.string(),
    new: v.boolean(),
    pincode: v.string(),
    profilePhoto: v.string(),
    stateCode: v.string(),
    stateName: v.string(),
    subDistrictCode: v.string(),
    subdistrictName: v.string(),
    tags: v.record(v.string(), v.string()),
    townCode: v.string(),
    townName: v.string(),
    villageCode: v.string(),
    villageName: v.string(),
    wardCode: v.string(),
    wardName: v.string(),
    yearOfBirth: v.string(),
  }),
)

export type UserDTOSchema = v.InferOutput<typeof UserDTOSchema>

export const ValidateTokenRequestSchema = v.partial(v.object({ authToken: v.string() }))

export type ValidateTokenRequestSchema = v.InferOutput<typeof ValidateTokenRequestSchema>

export const VerifyAadhaarOtpSchema = v.partial(
  v.object({ otp: v.string(), restrictions: v.string(), txnId: v.string() }),
)

export type VerifyAadhaarOtpSchema = v.InferOutput<typeof VerifyAadhaarOtpSchema>

export const VerifyAadhaarWithBioSchema = v.partial(
  v.object({
    aadhaar: v.pipe(v.string(), v.regex(/^(\d{12}|\d{16})*$/)),
    bioType: v.string(),
    pid: v.string(),
    restrictions: v.string(),
  }),
)

export type VerifyAadhaarWithBioSchema = v.InferOutput<typeof VerifyAadhaarWithBioSchema>

export const VerifyMobileRequestSchema = v.partial(v.object({ otp: v.string(), txnId: v.string() }))

export type VerifyMobileRequestSchema = v.InferOutput<typeof VerifyMobileRequestSchema>
