import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ source: z.string(), anonymized: z.boolean(), token: z.string() }))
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
    .input(z.object({ subDivisionIso31662: z.string(), personalNameFull: z.string() }))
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
    .input(z.object({ chineseSurnameLatin: z.string(), chineseGivenNameLatin: z.string() }))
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
        z.object({
          chineseSurnameLatin: z.string(),
          chineseGivenNameLatin: z.string(),
          knownGender: z.string(),
        }),
      )
      .output(NameMatchCandidatesOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonChineseNameMatchChineseSurnameLatinChineseGivenNameLatinChineseName: t.procedure
    .input(
      z.object({
        chineseSurnameLatin: z.string(),
        chineseGivenNameLatin: z.string(),
        chineseName: z.string(),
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
        z.object({
          countryIso2From: z.string(),
          firstNameFrom: z.string(),
          lastNameFrom: z.string(),
          countryIso2To: z.string(),
          firstNameTo: z.string(),
          lastNameTo: z.string(),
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
    .input(z.object({ personalNameFull: z.string() }))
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
    .input(z.object({ countryIso2: z.string(), firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ firstName: z.string() }))
    .output(FirstLastNameGenderedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonGenderFirstNameLastName: t.procedure
    .input(z.object({ firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ chineseName: z.string() }))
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
    .input(z.object({ chineseSurnameLatin: z.string(), chineseGivenNameLatin: z.string() }))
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
    .input(z.object({ fullName: z.string() }))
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
    .input(z.object({ fullName: z.string(), countryIso2: z.string() }))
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
    .input(z.object({ firstName: z.string(), lastName: z.string(), countryIso2: z.string() }))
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
    .input(z.object({ japaneseSurname: z.string(), japaneseGivenName: z.string() }))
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
    .input(z.object({ japaneseName: z.string() }))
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
    .input(z.object({ japaneseSurnameLatin: z.string(), japaneseGivenNameLatin: z.string() }))
    .output(NameMatchCandidatesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonJapaneseNameKanjiCandidatesJapaneseSurnameLatinJapaneseGivenNameLatinKnownGender:
    t.procedure
      .input(
        z.object({
          japaneseSurnameLatin: z.string(),
          japaneseGivenNameLatin: z.string(),
          knownGender: z.string(),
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
    .input(z.object({ japaneseSurnameKanji: z.string(), japaneseGivenNameKanji: z.string() }))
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
      z.object({
        japaneseSurnameLatin: z.string(),
        japaneseGivenNameLatin: z.string(),
        japaneseName: z.string(),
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
        z.object({
          japaneseSurnameLatin: z.string(),
          japaneseGivenNameLatin: z.string(),
          japaneseName: z.string(),
        }),
      )
      .output(FeedbackLoopOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonLearnableSourceLearnableToken: t.procedure
    .input(z.object({ source: z.string(), learnable: z.boolean(), token: z.string() }))
    .output(APIKeyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonNameTypeProperNoun: t.procedure
    .input(z.object({ properNoun: z.string() }))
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
    .input(z.object({ properNoun: z.string(), countryIso2: z.string() }))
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
    .input(z.object({ firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ chineseName: z.string() }))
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
    .input(z.object({ japaneseName: z.string() }))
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
    .input(z.object({ nameFull: z.string() }))
    .output(PersonalNameParsedOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonParseNameNameFullCountryIso2: t.procedure
    .input(z.object({ nameFull: z.string(), countryIso2: z.string() }))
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
    .input(z.object({ firstName: z.string(), lastName: z.string(), phoneNumber: z.string() }))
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
      z.object({
        firstName: z.string(),
        lastName: z.string(),
        phoneNumber: z.string(),
        countryIso2: z.string(),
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
        z.object({
          firstName: z.string(),
          lastName: z.string(),
          phoneNumber: z.string(),
          phoneNumberE164: z.string(),
          countryIso2: z.string(),
        }),
      )
      .output(FirstLastNamePhoneCodedOutSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApi2JsonPinyinChineseNameChineseName: t.procedure
    .input(z.object({ chineseName: z.string() }))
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
      z.object({
        countryIso2: z.string(),
        subDivisionIso31662: z.string(),
        personalNameFull: z.string(),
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
    .input(z.object({ subDivisionIso31662: z.string(), personalNameFull: z.string() }))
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
    .input(z.object({ countryIso2: z.string(), firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ classifierName: z.string() }))
    .output(APIClassifierTaxonomyOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi2JsonUsRaceEthnicityFirstNameLastName: t.procedure
    .input(z.object({ firstName: z.string(), lastName: z.string() }))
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
    .input(z.object({ firstName: z.string(), lastName: z.string(), zip5Code: z.string() }))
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
