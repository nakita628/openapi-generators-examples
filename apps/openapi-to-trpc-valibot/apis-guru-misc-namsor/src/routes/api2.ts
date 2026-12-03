import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ source: v.string(), anonymized: v.boolean(), token: v.string() }))
    .output(APIKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonApiKeyInfo: t.procedure.output(APIKeyOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiServices: t.procedure.output(APIServicesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiStatus: t.procedure.output(APIClassifiersStatusOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsage: t.procedure.output(APIPeriodUsageOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsageHistory: t.procedure.output(APIUsageHistoryOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonApiUsageHistoryAggregate: t.procedure.output(APIUsageAggregatedOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonCastegroupIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }))
    .output(PersonalNameCastegroupOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCastegroupIndianFullBatch: t.procedure
    .input(BatchPersonalNameSubdivisionInSchema)
    .output(BatchPersonalNameCastegroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameCandidatesChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameCandidatesGenderBatch: t.procedure
    .input(BatchFirstLastNameGenderInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonChineseNameGenderCandidatesChineseSurnameLatinChineseGivenNameLatinKnownGender:
    t.procedure
      .input(
        v.object({
          chineseSurnameLatin: v.string(),
          chineseGivenNameLatin: v.string(),
          knownGender: v.string(),
        }),
      )
      .output(NameMatchCandidatesOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName: t.procedure
    .input(
      v.object({
        chineseSurnameLatin: v.string(),
        chineseGivenNameLatin: v.string(),
        chineseName: v.string(),
      }),
    )
    .output(NameMatchedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonChineseNameMatchBatch: t.procedure
    .input(BatchMatchPersonalFirstLastNameInSchema)
    .output(BatchNameMatchedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCorridorCountryIso2FromFirstNameFromLastNameFromCountryIso2ToFirstNameToLastNameTo:
    t.procedure
      .input(
        v.object({
          countryIso2From: v.string(),
          firstNameFrom: v.string(),
          lastNameFrom: v.string(),
          countryIso2To: v.string(),
          firstNameTo: v.string(),
          lastNameTo: v.string(),
        }),
      )
      .output(CorridorOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonCorridorBatch: t.procedure
    .input(BatchCorridorInSchema)
    .output(BatchCorridorOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonCountryPersonalNameFull: t.procedure
    .input(v.object({ personalNameFull: v.string() }))
    .output(PersonalNameGeoOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonCountryBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGeoOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonDiasporaCountryIso2FirstNameLastName: t.procedure
    .input(v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameDiasporaedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonDiasporaBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameDiasporaedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstName: t.procedure
    .input(v.object({ firstName: v.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstNameLastName: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNameChineseName: t.procedure
    .input(v.object({ chineseName: v.string() }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderChineseNamePinyinChineseSurnameLatinChineseGivenNameLatin: t.procedure
    .input(v.object({ chineseSurnameLatin: v.string(), chineseGivenNameLatin: v.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderChineseNamePinyinBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullFullName: t.procedure
    .input(v.object({ fullName: v.string() }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFullGeoFullNameCountryIso2: t.procedure
    .input(v.object({ fullName: v.string(), countryIso2: v.string() }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderFullGeoBatch: t.procedure
    .input(BatchPersonalNameGeoInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderGeoFirstNameLastNameCountryIso2: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string(), countryIso2: v.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderGeoBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameJapaneseSurnameJapaneseGivenName: t.procedure
    .input(v.object({ japaneseSurname: v.string(), japaneseGivenName: v.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderJapaneseNameFullJapaneseName: t.procedure
    .input(v.object({ japaneseName: v.string() }))
    .output(PersonalNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonGenderJapaneseNameFullBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameGenderedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameGenderKanjiCandidatesBatch: t.procedure
    .input(BatchFirstLastNameGenderInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatin: t.procedure
    .input(v.object({ japaneseSurnameLatin: v.string(), japaneseGivenNameLatin: v.string() }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender:
    t.procedure
      .input(
        v.object({
          japaneseSurnameLatin: v.string(),
          japaneseGivenNameLatin: v.string(),
          knownGender: v.string(),
        }),
      )
      .output(NameMatchCandidatesOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApi2JsonJapaneseNameKanjiCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameLatinCandidatesJapaneseSurnameKanjiJapaneseGivenNameKanji: t.procedure
    .input(v.object({ japaneseSurnameKanji: v.string(), japaneseGivenNameKanji: v.string() }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameLatinCandidatesBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchNameMatchCandidatesOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName: t.procedure
    .input(
      v.object({
        japaneseSurnameLatin: v.string(),
        japaneseGivenNameLatin: v.string(),
        japaneseName: v.string(),
      }),
    )
    .output(NameMatchedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonJapaneseNameMatchBatch: t.procedure
    .input(BatchMatchPersonalFirstLastNameInSchema)
    .output(BatchNameMatchedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameMatchFeedbackLoopJapaneseSurnameLatinJapaneseGivenNameLatinJapaneseName:
    t.procedure
      .input(
        v.object({
          japaneseSurnameLatin: v.string(),
          japaneseGivenNameLatin: v.string(),
          japaneseName: v.string(),
        }),
      )
      .output(FeedbackLoopOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonLearnableSourceLearnableToken: t.procedure
    .input(v.object({ source: v.string(), learnable: v.boolean(), token: v.string() }))
    .output(APIKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeProperNoun: t.procedure
    .input(v.object({ properNoun: v.string() }))
    .output(ProperNounCategorizedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeBatch: t.procedure
    .input(BatchNameInSchema)
    .output(BatchProperNounCategorizedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeGeoProperNounCountryIso2: t.procedure
    .input(v.object({ properNoun: v.string(), countryIso2: v.string() }))
    .output(ProperNounCategorizedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonNameTypeGeoBatch: t.procedure
    .input(BatchNameGeoInSchema)
    .output(BatchProperNounCategorizedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonOriginFirstNameLastName: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameOriginedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonOriginBatch: t.procedure
    .input(BatchFirstLastNameInSchema)
    .output(BatchFirstLastNameOriginedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseChineseNameChineseName: t.procedure
    .input(v.object({ chineseName: v.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseJapaneseNameJapaneseName: t.procedure
    .input(v.object({ japaneseName: v.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseJapaneseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFull: t.procedure
    .input(v.object({ nameFull: v.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFullCountryIso2: t.procedure
    .input(v.object({ nameFull: v.string(), countryIso2: v.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonParseNameGeoBatch: t.procedure
    .input(BatchPersonalNameGeoInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeFirstNameLastNamePhoneNumber: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string(), phoneNumber: v.string() }))
    .output(FirstLastNamePhoneCodedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeBatch: t.procedure
    .input(BatchFirstLastNamePhoneNumberInSchema)
    .output(BatchFirstLastNamePhoneCodedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFirstNameLastNamePhoneNumberCountryIso2: t.procedure
    .input(
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        phoneNumber: v.string(),
        countryIso2: v.string(),
      }),
    )
    .output(FirstLastNamePhoneCodedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPhoneCodeGeoBatch: t.procedure
    .input(BatchFirstLastNamePhoneNumberGeoInSchema)
    .output(BatchFirstLastNamePhoneCodedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonPhoneCodeGeoFeedbackLoopFirstNameLastNamePhoneNumberPhoneNumberE164CountryIso2:
    t.procedure
      .input(
        v.object({
          firstName: v.string(),
          lastName: v.string(),
          phoneNumber: v.string(),
          phoneNumberE164: v.string(),
          countryIso2: v.string(),
        }),
      )
      .output(FirstLastNamePhoneCodedOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonPinyinChineseNameChineseName: t.procedure
    .input(v.object({ chineseName: v.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonPinyinChineseNameBatch: t.procedure
    .input(BatchPersonalNameInSchema)
    .output(BatchPersonalNameParsedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonRegions: t.procedure.output(RegionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonReligionFullCountryIso2SubDivisionIso31662PersonalNameFull: t.procedure
    .input(
      v.object({
        countryIso2: v.string(),
        subDivisionIso31662: v.string(),
        personalNameFull: v.string(),
      }),
    )
    .output(PersonalNameReligionedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionFullBatch: t.procedure
    .input(BatchPersonalNameGeoSubdivisionInSchema)
    .output(BatchPersonalNameReligionedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonReligionIndianFullSubDivisionIso31662PersonalNameFull: t.procedure
    .input(v.object({ subDivisionIso31662: v.string(), personalNameFull: v.string() }))
    .output(PersonalNameReligionedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonReligionIndianFullBatch: t.procedure
    .input(BatchPersonalNameSubdivisionInSchema)
    .output(BatchPersonalNameReligionedOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSoftwareVersion: t.procedure.output(SoftwareVersionOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi2JsonSubclassificationCountryIso2FirstNameLastName: t.procedure
    .input(v.object({ countryIso2: v.string(), firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameGeoSubclassificationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGeoSubclassificationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonSubclassificationIndianFirstNameLastName: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameGeoSubclassificationOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonSubclassificationIndianBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameGeoSubclassificationOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonTaxonomyClassesClassifierName: t.procedure
    .input(v.object({ classifierName: v.string() }))
    .output(APIClassifierTaxonomyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityFirstNameLastName: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string() }))
    .output(FirstLastNameUSRaceEthnicityOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsRaceEthnicityBatch: t.procedure
    .input(BatchFirstLastNameGeoInSchema)
    .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityZIP5FirstNameLastNameZip5Code: t.procedure
    .input(v.object({ firstName: v.string(), lastName: v.string(), zip5Code: v.string() }))
    .output(FirstLastNameUSRaceEthnicityOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApi2JsonUsZipRaceEthnicityBatch: t.procedure
    .input(BatchFirstLastNameGeoZippedInSchema)
    .output(BatchFirstLastNameUSRaceEthnicityOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
