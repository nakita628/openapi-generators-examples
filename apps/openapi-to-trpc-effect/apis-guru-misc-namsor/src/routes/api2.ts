import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  APIClassifierTaxonomyOutSchema,
  APIClassifiersStatusOutSchema,
  APIKeyOutSchema,
  APIPeriodUsageOutSchema,
  APIServicesOutSchema,
  APIUsageAggregatedOutSchema,
  APIUsageHistoryOutSchema,
  BatchCorridorInSchema,
  BatchCorridorOutSchema,
  BatchFirstLastNameDiasporaedOutSchema,
  BatchFirstLastNameGenderInSchema,
  BatchFirstLastNameGenderedOutSchema,
  BatchFirstLastNameGeoInSchema,
  BatchFirstLastNameGeoSubclassificationOutSchema,
  BatchFirstLastNameGeoZippedInSchema,
  BatchFirstLastNameInSchema,
  BatchFirstLastNameOriginedOutSchema,
  BatchFirstLastNamePhoneCodedOutSchema,
  BatchFirstLastNamePhoneNumberGeoInSchema,
  BatchFirstLastNamePhoneNumberInSchema,
  BatchFirstLastNameUSRaceEthnicityOutSchema,
  BatchMatchPersonalFirstLastNameInSchema,
  BatchNameGeoInSchema,
  BatchNameInSchema,
  BatchNameMatchCandidatesOutSchema,
  BatchNameMatchedOutSchema,
  BatchPersonalNameCastegroupOutSchema,
  BatchPersonalNameGenderedOutSchema,
  BatchPersonalNameGeoInSchema,
  BatchPersonalNameGeoOutSchema,
  BatchPersonalNameGeoSubdivisionInSchema,
  BatchPersonalNameInSchema,
  BatchPersonalNameParsedOutSchema,
  BatchPersonalNameReligionedOutSchema,
  BatchPersonalNameSubdivisionInSchema,
  BatchProperNounCategorizedOutSchema,
  CorridorOutSchema,
  FeedbackLoopOutSchema,
  FirstLastNameDiasporaedOutSchema,
  FirstLastNameGenderedOutSchema,
  FirstLastNameGeoSubclassificationOutSchema,
  FirstLastNameOriginedOutSchema,
  FirstLastNamePhoneCodedOutSchema,
  FirstLastNameUSRaceEthnicityOutSchema,
  NameMatchCandidatesOutSchema,
  NameMatchedOutSchema,
  PersonalNameCastegroupOutSchema,
  PersonalNameGenderedOutSchema,
  PersonalNameGeoOutSchema,
  PersonalNameParsedOutSchema,
  PersonalNameReligionedOutSchema,
  ProperNounCategorizedOutSchema,
  RegionOutSchema,
  SoftwareVersionOutSchema,
} from '../components'

const t = initTRPC.create()

export const api2Router = t.router({
  getApi2JsonAnonymizeSourceAnonymizedToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, anonymized: Schema.Boolean, token: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiKeyInfo: t.procedure
    .output(Schema.toStandardSchemaV1(APIKeyOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiServices: t.procedure
    .output(Schema.toStandardSchemaV1(APIServicesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiStatus: t.procedure
    .output(Schema.toStandardSchemaV1(APIClassifiersStatusOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiUsage: t.procedure
    .output(Schema.toStandardSchemaV1(APIPeriodUsageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiUsageHistory: t.procedure
    .output(Schema.toStandardSchemaV1(APIUsageHistoryOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiUsageHistoryAggregate: t.procedure
    .output(Schema.toStandardSchemaV1(APIUsageAggregatedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonalNameCastegroupOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCastegroupIndianFullBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameCastegroupOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesGenderBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            chineseSurnameLatin: Schema.String,
            chineseGivenNameLatin: Schema.String,
            knownGender: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chineseSurnameLatin: Schema.String,
          chineseGivenNameLatin: Schema.String,
          chineseName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameMatchedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameMatchBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            countryIso2From: Schema.String,
            firstNameFrom: Schema.String,
            lastNameFrom: Schema.String,
            countryIso2To: Schema.String,
            firstNameTo: Schema.String,
            lastNameTo: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(CorridorOutSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonCorridorBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchCorridorInSchema))
    .output(Schema.toStandardSchemaV1(BatchCorridorOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCountryPersonalNameFull: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ personalNameFull: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameGeoOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCountryBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameGeoOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonDiasporaCountryIso2FirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameDiasporaedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonDiasporaBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameDiasporaedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ firstName: Schema.String })))
    .output(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNameChineseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ chineseSurnameLatin: Schema.String, chineseGivenNameLatin: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNamePinyinBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullFullName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fullName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullGeoFullNameCountryIso2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fullName: Schema.String, countryIso2: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullGeoBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderGeoFirstNameLastNameCountryIso2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderGeoBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ japaneseSurname: Schema.String, japaneseGivenName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameFullJapaneseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameGenderedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameFullBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameGenderedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameGenderKanjiCandidatesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGenderInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            japaneseSurnameLatin: Schema.String,
            japaneseGivenNameLatin: Schema.String,
            knownGender: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonJapaneseNameKanjiCandidatesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameKanji: Schema.String,
          japaneseGivenNameKanji: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameMatchCandidatesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameLatinCandidatesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchCandidatesOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          japaneseSurnameLatin: Schema.String,
          japaneseGivenNameLatin: Schema.String,
          japaneseName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NameMatchedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameMatchBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMatchPersonalFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchNameMatchedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            japaneseSurnameLatin: Schema.String,
            japaneseGivenNameLatin: Schema.String,
            japaneseName: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FeedbackLoopOutSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonLearnableSourceLearnableToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String, learnable: Schema.Boolean, token: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeyOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeProperNoun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ properNoun: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeGeoProperNounCountryIso2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ properNoun: Schema.String, countryIso2: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProperNounCategorizedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeGeoBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchProperNounCategorizedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonOriginFirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameOriginedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonOriginBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameOriginedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseChineseNameChineseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseChineseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseJapaneseNameJapaneseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ japaneseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseJapaneseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFull: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ nameFull: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFullCountryIso2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ nameFull: Schema.String, countryIso2: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameGeoBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeFirstNameLastNamePhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          phoneNumber: Schema.String,
          countryIso2: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeGeoBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneNumberGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNamePhoneCodedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            firstName: Schema.String,
            lastName: Schema.String,
            phoneNumber: Schema.String,
            phoneNumberE164: Schema.String,
            countryIso2: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(FirstLastNamePhoneCodedOutSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonPinyinChineseNameChineseName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chineseName: Schema.String })))
    .output(Schema.toStandardSchemaV1(PersonalNameParsedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPinyinChineseNameBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameParsedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonRegions: t.procedure.output(Schema.toStandardSchemaV1(RegionOutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          subDivisionIso31662: Schema.String,
          personalNameFull: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionFullBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameGeoSubdivisionInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subDivisionIso31662: Schema.String, personalNameFull: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PersonalNameReligionedOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionIndianFullBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchPersonalNameSubdivisionInSchema))
    .output(Schema.toStandardSchemaV1(BatchPersonalNameReligionedOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSoftwareVersion: t.procedure
    .output(Schema.toStandardSchemaV1(SoftwareVersionOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSubclassificationCountryIso2FirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryIso2: Schema.String,
          firstName: Schema.String,
          lastName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSubclassificationIndianFirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameGeoSubclassificationOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationIndianBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameGeoSubclassificationOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonTaxonomyClassesClassifierName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ classifierName: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIClassifierTaxonomyOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityFirstNameLastName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ firstName: Schema.String, lastName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsRaceEthnicityBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          firstName: Schema.String,
          lastName: Schema.String,
          zip5Code: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstLastNameUSRaceEthnicityOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsZipRaceEthnicityBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchFirstLastNameGeoZippedInSchema))
    .output(Schema.toStandardSchemaV1(BatchFirstLastNameUSRaceEthnicityOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
