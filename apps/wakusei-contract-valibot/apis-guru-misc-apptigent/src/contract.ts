import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  InputCalculateMinMaxSchema,
  InputCalculateNumberSchema,
  InputCalculateNumbersSchema,
  InputCalculatePowerSchema,
  InputCalculateSeriesSchema,
  InputCaseConversionSchema,
  InputCollectionConversionSchema,
  InputCollectionConversionXMLSchema,
  InputCollectionCountSchema,
  InputCollectionFilterSchema,
  InputCollectionModifySchema,
  InputCollectionReplaceSchema,
  InputCollectionSearchNumericSchema,
  InputCollectionSearchSchema,
  InputCollectionSortSchema,
  InputCollectionSplitSchema,
  InputConvertAngleSchema,
  InputConvertAreaSchema,
  InputConvertDistanceSchema,
  InputConvertDurationSchema,
  InputConvertEnergySchema,
  InputConvertPowerSchema,
  InputConvertSpeedSchema,
  InputConvertTemperatureSchema,
  InputConvertVolumeSchema,
  InputConvertWeightSchema,
  InputCsvConversionJSONSchema,
  InputCurrencyConversionSchema,
  InputCurrencyFormatSchema,
  InputDataQuerySchema,
  InputDateTimeConversionSchema,
  InputDateTimeDifferenceSchema,
  InputDateTimeFormatSchema,
  InputDateTimeInfoSchema,
  InputGenerateHashSchema,
  InputGenerateUniqueIDSchema,
  InputJoinStringsSchema,
  InputJsonConversionCSVSchema,
  InputJsonConversionHTMLSchema,
  InputJsonConversionXMLSchema,
  InputMarketIndexSchema,
  InputNumberRangeSchema,
  InputQRCodeSchema,
  InputRedactStringSchema,
  InputReplaceStringSchema,
  InputSplitStringSchema,
  InputStockPricesSchema,
  InputStringComparisonSchema,
  InputStringContainsSchema,
  InputStringSchema,
  InputStringToFileSchema,
  InputTextToSpeechSchema,
  InputTranslateStringSchema,
  InputTrimStringSchema,
  InputVerifyHashSchema,
  InputXmlConversionJSONSchema,
  OutputBooleanSchema,
  OutputCollectionNumberSchema,
  OutputCollectionResultSchema,
  OutputCollectionStringSchema,
  OutputDateDifferenceSchema,
  OutputDateInfoSchema,
  OutputMarketIndexSchema,
  OutputMultiCollectionSchema,
  OutputNumberSchema,
  OutputStockPriceSchema,
  OutputStringArraySchema,
  OutputStringSchema,
} from './components'

export const contract = {
  postAddToCollection: oc
    .route({
      method: 'POST',
      path: '/AddToCollection',
      tags: ['Collections'],
      summary: 'Collections - Add to collection',
      description: 'Add an item to a collection',
    })
    .input(InputCollectionModifySchema)
    .output(OutputCollectionResultSchema),
  postCSVtoJSON: oc
    .route({
      method: 'POST',
      path: '/CSVtoJSON',
      tags: ['Data'],
      summary: 'Data - CSV to JSON',
      description: 'Convert a CSV string to a JSON array',
    })
    .input(InputCsvConversionJSONSchema)
    .output(OutputStringSchema),
  postCalculateAbsolute: oc
    .route({
      method: 'POST',
      path: '/CalculateAbsolute',
      tags: ['Math'],
      summary: 'Math - Calculate Absolute',
      description: 'Calculate the absolute value of a number',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateAddition: oc
    .route({
      method: 'POST',
      path: '/CalculateAddition',
      tags: ['Math'],
      summary: 'Math - Calculate Addition',
      description: 'Calculate the sum of two numbers',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculateAverage: oc
    .route({
      method: 'POST',
      path: '/CalculateAverage',
      tags: ['Math'],
      summary: 'Math - Calculate average',
      description: 'Calculate the average of two or more numbers',
    })
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema),
  postCalculateCosine: oc
    .route({
      method: 'POST',
      path: '/CalculateCosine',
      tags: ['Math'],
      summary: 'Math - Calculate Cosine',
      description: 'Calculate the cosine value of an angle',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateDivision: oc
    .route({
      method: 'POST',
      path: '/CalculateDivision',
      tags: ['Math'],
      summary: 'Math - Calculate Division',
      description: 'Calculate the quotient of two numbers',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculateLogarithm: oc
    .route({
      method: 'POST',
      path: '/CalculateLogarithm',
      tags: ['Math'],
      summary: 'Math - Calculate Logarithm',
      description: 'Calculate the logarithm of a number',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateMedian: oc
    .route({
      method: 'POST',
      path: '/CalculateMedian',
      tags: ['Math'],
      summary: 'Math - Calculate median',
      description: 'Calculate the median of two or more numbers',
    })
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema),
  postCalculateMinMax: oc
    .route({
      method: 'POST',
      path: '/CalculateMinMax',
      tags: ['Math'],
      summary: 'Math - Calculate minimum or maximum',
      description: 'Calculate the minimum or maximum value in a sequence of numbers',
    })
    .input(InputCalculateMinMaxSchema)
    .output(OutputNumberSchema),
  postCalculateModulo: oc
    .route({
      method: 'POST',
      path: '/CalculateModulo',
      tags: ['Math'],
      summary: 'Math - Calculate Modulo',
      description: 'Calculate the remainder of dividing two numbers',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculateMultiplication: oc
    .route({
      method: 'POST',
      path: '/CalculateMultiplication',
      tags: ['Math'],
      summary: 'Math - Calculate Multiplication',
      description: 'Calculate the product of two numbers',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculateNthRoot: oc
    .route({
      method: 'POST',
      path: '/CalculateNthRoot',
      tags: ['Math'],
      summary: 'Math - Calculate Nth Root',
      description: 'Calculate the n-th root of a number',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculatePower: oc
    .route({
      method: 'POST',
      path: '/CalculatePower',
      tags: ['Math'],
      summary: 'Math - Calculate power',
      description: 'Raise number to a specified power',
    })
    .input(InputCalculatePowerSchema)
    .output(OutputNumberSchema),
  postCalculateSine: oc
    .route({
      method: 'POST',
      path: '/CalculateSine',
      tags: ['Math'],
      summary: 'Math - Calculate Sine',
      description: 'Calculate the sine value of an angle',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateSquareRoot: oc
    .route({
      method: 'POST',
      path: '/CalculateSquareRoot',
      tags: ['Math'],
      summary: 'Math - Calculate Square Root',
      description: 'Calculate the square root of a number',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateSubtraction: oc
    .route({
      method: 'POST',
      path: '/CalculateSubtraction',
      tags: ['Math'],
      summary: 'Math - Calculate Subtraction',
      description: 'Calculate the difference between two numbers',
    })
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema),
  postCalculateSum: oc
    .route({
      method: 'POST',
      path: '/CalculateSum',
      tags: ['Math'],
      summary: 'Math - Calculate sum',
      description: 'Calculate the sum of two or more numbers',
    })
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema),
  postCalculateTangent: oc
    .route({
      method: 'POST',
      path: '/CalculateTangent',
      tags: ['Math'],
      summary: 'Math - Calculate Tangent',
      description: 'Calculate the tangent value of an angle',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postCalculateVariance: oc
    .route({
      method: 'POST',
      path: '/CalculateVariance',
      tags: ['Math'],
      summary: 'Math - Calculate variance',
      description: 'Calculate the statistical variance of two or more numbers',
    })
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema),
  postCollectionContainsNumber: oc
    .route({
      method: 'POST',
      path: '/CollectionContainsNumber',
      tags: ['Collections'],
      summary: 'Collections - Contains number',
      description: 'Determine if a collection contains a specific number',
    })
    .input(InputCollectionSearchNumericSchema)
    .output(OutputCollectionNumberSchema),
  postCollectionContainsString: oc
    .route({
      method: 'POST',
      path: '/CollectionContainsString',
      tags: ['Collections'],
      summary: 'Collections - Contains string',
      description: 'Determine if any items in a collection contain a specific string',
    })
    .input(InputCollectionSearchSchema)
    .output(OutputCollectionStringSchema),
  postCollectionEndsWithString: oc
    .route({
      method: 'POST',
      path: '/CollectionEndsWithString',
      tags: ['Collections'],
      summary: 'Collections - Ends with string',
      description: 'Determine if any items in a collection end with a specific string',
    })
    .input(InputCollectionSearchSchema)
    .output(OutputCollectionStringSchema),
  postCollectionStartsWithString: oc
    .route({
      method: 'POST',
      path: '/CollectionStartsWithString',
      tags: ['Collections'],
      summary: 'Collections - Starts with string',
      description: 'Determine if any items in a collection start with a specific string',
    })
    .input(InputCollectionSearchSchema)
    .output(OutputCollectionStringSchema),
  postCollectionToJSON: oc
    .route({
      method: 'POST',
      path: '/CollectionToJSON',
      tags: ['Collections'],
      summary: 'Collections - Collection to JSON',
      description: 'Convert a collection to a named JSON object',
    })
    .input(InputCollectionConversionSchema)
    .output(OutputStringSchema),
  postCollectionToXML: oc
    .route({
      method: 'POST',
      path: '/CollectionToXML',
      tags: ['Collections'],
      summary: 'Collections - Collection to XML',
      description: 'Convert a collection to an XML string',
    })
    .input(InputCollectionConversionXMLSchema)
    .output(OutputStringSchema),
  postCompareStrings: oc
    .route({
      method: 'POST',
      path: '/CompareStrings',
      tags: ['Text'],
      summary: 'Text - Compare strings',
      description: 'Perform a comparison of two strings',
    })
    .input(InputStringComparisonSchema)
    .output(OutputStringSchema),
  postContainsString: oc
    .route({
      method: 'POST',
      path: '/ContainsString',
      tags: ['Text'],
      summary: 'Text - Contains string',
      description: 'Determine if a string contains another string',
    })
    .input(InputStringContainsSchema)
    .output(OutputStringSchema),
  postConvertAngle: oc
    .route({
      method: 'POST',
      path: '/ConvertAngle',
      tags: ['Math'],
      summary: 'Math - Convert angle',
      description: 'Convert value from one angle measurement to another',
    })
    .input(InputConvertAngleSchema)
    .output(OutputNumberSchema),
  postConvertArea: oc
    .route({
      method: 'POST',
      path: '/ConvertArea',
      tags: ['Math'],
      summary: 'Math - Convert area',
      description: 'Convert value from one area measurement to another',
    })
    .input(InputConvertAreaSchema)
    .output(OutputNumberSchema),
  postConvertCase: oc
    .route({
      method: 'POST',
      path: '/ConvertCase',
      tags: ['Text'],
      summary: 'Text - Convert case',
      description: 'Convert string to upper, lower or title case',
    })
    .input(InputCaseConversionSchema)
    .output(OutputStringSchema),
  postConvertCurrency: oc
    .route({
      method: 'POST',
      path: '/ConvertCurrency',
      tags: ['Finance'],
      summary: 'Currency - Convert currency',
      description: 'Calculate monetary value in a different currency',
    })
    .input(InputCurrencyConversionSchema)
    .output(OutputNumberSchema),
  postConvertDistance: oc
    .route({
      method: 'POST',
      path: '/ConvertDistance',
      tags: ['Math'],
      summary: 'Math - Convert distance',
      description: 'Convert value from one distance measurement to another',
    })
    .input(InputConvertDistanceSchema)
    .output(OutputNumberSchema),
  postConvertDuration: oc
    .route({
      method: 'POST',
      path: '/ConvertDuration',
      tags: ['Math'],
      summary: 'Math - Convert duration',
      description: 'Convert value from one duration measurement to another',
    })
    .input(InputConvertDurationSchema)
    .output(OutputNumberSchema),
  postConvertEnergy: oc
    .route({
      method: 'POST',
      path: '/ConvertEnergy',
      tags: ['Math'],
      summary: 'Math - Convert energy',
      description: 'Convert value from one energy measurement to another',
    })
    .input(InputConvertEnergySchema)
    .output(OutputNumberSchema),
  postConvertImage: oc.route({
    method: 'POST',
    path: '/ConvertImage',
    tags: ['Files'],
    summary: 'Files - Convert Image',
    description: 'Convert an image from one format to another',
  }),
  postConvertPower: oc
    .route({
      method: 'POST',
      path: '/ConvertPower',
      tags: ['Math'],
      summary: 'Math - Convert power',
      description: 'Convert value from one power measurement to another',
    })
    .input(InputConvertPowerSchema)
    .output(OutputNumberSchema),
  postConvertSpeed: oc
    .route({
      method: 'POST',
      path: '/ConvertSpeed',
      tags: ['Math'],
      summary: 'Math - Convert speed',
      description: 'Convert value from one speed measurement to another',
    })
    .input(InputConvertSpeedSchema)
    .output(OutputNumberSchema),
  postConvertTemperature: oc
    .route({
      method: 'POST',
      path: '/ConvertTemperature',
      tags: ['Math'],
      summary: 'Math - Convert temperature',
      description: 'Convert value from one temperature measurement to another',
    })
    .input(InputConvertTemperatureSchema)
    .output(OutputNumberSchema),
  postConvertVolume: oc
    .route({
      method: 'POST',
      path: '/ConvertVolume',
      tags: ['Math'],
      summary: 'Math - Convert volume',
      description: 'Convert value from one volume measurement to another',
    })
    .input(InputConvertVolumeSchema)
    .output(OutputNumberSchema),
  postConvertWeight: oc
    .route({
      method: 'POST',
      path: '/ConvertWeight',
      tags: ['Math'],
      summary: 'Math - Convert weight',
      description: 'Convert value from one weight measurement to another',
    })
    .input(InputConvertWeightSchema)
    .output(OutputNumberSchema),
  postCountCollection: oc
    .route({
      method: 'POST',
      path: '/CountCollection',
      tags: ['Collections'],
      summary: 'Collections - Count collection',
      description: 'Count a collection of items',
    })
    .input(InputCollectionCountSchema)
    .output(OutputNumberSchema),
  postCropImage: oc.route({
    method: 'POST',
    path: '/CropImage',
    tags: ['Files'],
    summary: 'Files - Crop Image',
    description: 'Crop an image',
  }),
  postDateTimeDifference: oc
    .route({
      method: 'POST',
      path: '/DateTimeDifference',
      tags: ['DateTime'],
      summary: 'DateTime - DateTime difference',
      description: 'Calculate the difference between two dates',
    })
    .input(InputDateTimeDifferenceSchema)
    .output(OutputDateDifferenceSchema),
  postDateTimeInfo: oc
    .route({
      method: 'POST',
      path: '/DateTimeInfo',
      tags: ['DateTime'],
      summary: 'DateTime - Get date and time information',
      description:
        'Retrieve useful date and time information, such as day of year, total seconds and ticks',
    })
    .input(InputDateTimeInfoSchema)
    .output(OutputDateInfoSchema),
  postDecodeString: oc
    .route({
      method: 'POST',
      path: '/DecodeString',
      tags: ['Text'],
      summary: 'Text - Decode string',
      description: 'Decode a string encoded with Base64 encoding',
    })
    .input(
      v.pipe(
        v.object({
          source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
        }),
        v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
      ),
    )
    .output(OutputStringSchema),
  postEncodeString: oc
    .route({
      method: 'POST',
      path: '/EncodeString',
      tags: ['Text'],
      summary: 'Text - Encode string',
      description: 'Encode a string using Base64 encoding',
    })
    .input(InputStringSchema)
    .output(OutputStringSchema),
  postFileToString: oc
    .route({
      method: 'POST',
      path: '/FileToString',
      tags: ['Files'],
      summary: 'Files - File to string',
      description: 'Convert a file to a Base64 string',
    })
    .output(OutputStringSchema),
  postFilterCollection: oc
    .route({
      method: 'POST',
      path: '/FilterCollection',
      tags: ['Collections'],
      summary: 'Collections - Filter collection',
      description: 'Filter a collection of strings by keyword',
    })
    .input(InputCollectionFilterSchema)
    .output(OutputCollectionResultSchema),
  postFlipImage: oc.route({
    method: 'POST',
    path: '/FlipImage',
    tags: ['Files'],
    summary: 'Files - Flip Image',
    description: 'Flip an image (horizontal or vertical)',
  }),
  postFormatCurrency: oc
    .route({
      method: 'POST',
      path: '/FormatCurrency',
      tags: ['Finance'],
      summary: 'Currency - Format currency',
      description: 'Apply currency symbol to a numeric value',
    })
    .input(InputCurrencyFormatSchema)
    .output(OutputStringSchema),
  postFormatDateTime: oc
    .route({
      method: 'POST',
      path: '/FormatDateTime',
      tags: ['DateTime'],
      summary: 'DateTime - Format date and time',
      description: 'Create a date/time string in a specific format',
    })
    .input(InputDateTimeFormatSchema)
    .output(OutputStringSchema),
  postGenerateGuid: oc
    .route({
      method: 'POST',
      path: '/GenerateGuid',
      tags: ['Text'],
      summary: 'Text - Generate GUID',
      description: 'Generate a globally unique identifier',
    })
    .input(InputGenerateUniqueIDSchema)
    .output(OutputStringSchema),
  postGenerateHash: oc
    .route({
      method: 'POST',
      path: '/GenerateHash',
      tags: ['Text'],
      summary: 'Text - Generate hash',
      description: 'Generate a hash value from a string',
    })
    .input(InputGenerateHashSchema)
    .output(OutputStringSchema),
  postGenerateQRCode: oc
    .route({
      method: 'POST',
      path: '/GenerateQRCode',
      tags: ['Files'],
      summary: 'Files - Generate QR code',
      description: 'Generate a QR code image',
    })
    .input(InputQRCodeSchema),
  postJSONtoCSV: oc
    .route({
      method: 'POST',
      path: '/JSONtoCSV',
      tags: ['Data'],
      summary: 'Data - JSON to CSV',
      description: 'Convert a JSON array to CSV string',
    })
    .input(InputJsonConversionCSVSchema)
    .output(OutputStringSchema),
  postJSONtoHTML: oc
    .route({
      method: 'POST',
      path: '/JSONtoHTML',
      tags: ['Data'],
      summary: 'Data - JSON to HTML Table',
      description: 'Convert a JSON array to an HTML table',
    })
    .input(InputJsonConversionHTMLSchema)
    .output(OutputStringSchema),
  postJSONtoXML: oc
    .route({
      method: 'POST',
      path: '/JSONtoXML',
      tags: ['Data'],
      summary: 'Data - JSON to XML',
      description: 'Convert a JSON object to an XML string',
    })
    .input(InputJsonConversionXMLSchema)
    .output(OutputStringSchema),
  postJoinStrings: oc
    .route({
      method: 'POST',
      path: '/JoinStrings',
      tags: ['Text'],
      summary: 'Text - Join strings',
      description: 'Join a collection of strings',
    })
    .input(InputJoinStringsSchema)
    .output(OutputStringSchema),
  postMarketIndex: oc
    .route({
      method: 'POST',
      path: '/MarketIndex',
      tags: ['Finance'],
      summary: 'Finance - Market index',
      description: 'Get current and historical market index information',
    })
    .input(InputMarketIndexSchema)
    .output(OutputMarketIndexSchema),
  postQueryJSON: oc
    .route({
      method: 'POST',
      path: '/QueryJSON',
      tags: ['Data'],
      summary: 'Data - Query JSON',
      description: 'Query a JSON object using a JSONPath expression',
    })
    .input(InputDataQuerySchema)
    .output(OutputStringSchema),
  postQueryXML: oc
    .route({
      method: 'POST',
      path: '/QueryXML',
      tags: ['Data'],
      summary: 'Data - Query XML',
      description: 'Query an XML string using an XPath expression',
    })
    .input(InputDataQuerySchema)
    .output(OutputStringSchema),
  postRandomNumber: oc
    .route({
      method: 'POST',
      path: '/RandomNumber',
      tags: ['Math'],
      summary: 'Math - Random number',
      description: 'Generate a random number within a specified range',
    })
    .input(InputNumberRangeSchema)
    .output(OutputNumberSchema),
  postRedactString: oc
    .route({
      method: 'POST',
      path: '/RedactString',
      tags: ['Text'],
      summary: 'Text - Redact string',
      description: 'Redact a strng containing sensitive content',
    })
    .input(InputRedactStringSchema)
    .output(OutputStringSchema),
  postRemoveFromCollection: oc
    .route({
      method: 'POST',
      path: '/RemoveFromCollection',
      tags: ['Collections'],
      summary: 'Collections - Remove from collection',
      description: 'Remove an item from a collection',
    })
    .input(InputCollectionModifySchema)
    .output(OutputCollectionResultSchema),
  postReplaceString: oc
    .route({
      method: 'POST',
      path: '/ReplaceString',
      tags: ['Text'],
      summary: 'Text - Replace string',
      description: 'Replace one value with another in a string',
    })
    .input(InputReplaceStringSchema)
    .output(OutputStringSchema),
  postReplaceValuesInCollection: oc
    .route({
      method: 'POST',
      path: '/ReplaceValuesInCollection',
      tags: ['Collections'],
      summary: 'Collections - Replace values in collection',
      description: 'Replace whole or partial strings in a collection',
    })
    .input(InputCollectionReplaceSchema)
    .output(OutputCollectionResultSchema),
  postResizeImage: oc.route({
    method: 'POST',
    path: '/ResizeImage',
    tags: ['Files'],
    summary: 'Files - Resize Image',
    description: 'Resize an image',
  }),
  postRotateImage: oc.route({
    method: 'POST',
    path: '/RotateImage',
    tags: ['Files'],
    summary: 'Files - Rotate Image',
    description: 'Rotate an image by specified number of degrees',
  }),
  postRoundNumber: oc
    .route({
      method: 'POST',
      path: '/RoundNumber',
      tags: ['Math'],
      summary: 'Math - Round number',
      description: 'Round a numeric value up or down',
    })
    .input(InputCalculateNumberSchema)
    .output(OutputNumberSchema),
  postShortenLink: oc
    .route({
      method: 'POST',
      path: '/ShortenLink',
      tags: ['Text'],
      summary: 'Text - Shorten hyperlink',
      description: 'Generate a simple, short URL from a complex URL',
    })
    .input(
      v.pipe(
        v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
        v.metadata({
          examples: [
            { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
          ],
        }),
      ),
    )
    .output(OutputStringSchema),
  postSortCollection: oc
    .route({
      method: 'POST',
      path: '/SortCollection',
      tags: ['Collections'],
      summary: 'Collections - Sort collection',
      description: 'Sort a collection of strings',
    })
    .input(InputCollectionSortSchema)
    .output(OutputCollectionResultSchema),
  postSpeechToText: oc
    .route({
      method: 'POST',
      path: '/SpeechToText',
      tags: ['Text'],
      summary: 'Text - Speech to Text',
      description: 'Convert audio file to text (10MB limit)',
    })
    .output(OutputStringSchema),
  postSplitCollection: oc
    .route({
      method: 'POST',
      path: '/SplitCollection',
      tags: ['Collections'],
      summary: 'Collections - Split collection',
      description: 'Split a collection of items by matching value or index',
    })
    .input(InputCollectionSplitSchema)
    .output(OutputMultiCollectionSchema),
  postSplitString: oc
    .route({
      method: 'POST',
      path: '/SplitString',
      tags: ['Text'],
      summary: 'Text - Split string',
      description: 'Split a string based upon one or more characters',
    })
    .input(InputSplitStringSchema)
    .output(OutputStringArraySchema),
  postStandardDeviation: oc
    .route({
      method: 'POST',
      path: '/StandardDeviation',
      tags: ['Math'],
      summary: 'Math - Calculate standard deviation',
      description: 'Calculate the standard deviation of two or more numbers',
    })
    .input(InputCalculateSeriesSchema)
    .output(OutputNumberSchema),
  postStockPrices: oc
    .route({
      method: 'POST',
      path: '/StockPrices',
      tags: ['Finance'],
      summary: 'Finance - Stock prices',
      description: 'Get current and historical stock price information',
    })
    .input(InputStockPricesSchema)
    .output(OutputStockPriceSchema),
  postStringToFile: oc
    .route({
      method: 'POST',
      path: '/StringToFile',
      tags: ['Text'],
      summary: 'Text - String to File',
      description: 'Convert text string to file',
    })
    .input(InputStringToFileSchema)
    .output(v.file()),
  postTextToSpeech: oc
    .route({
      method: 'POST',
      path: '/TextToSpeech',
      tags: ['Text'],
      summary: 'Text - Text to Speech',
      description: 'Convert text to an audio file using AI-driven speech synthesis.',
    })
    .input(InputTextToSpeechSchema),
  postTranslateString: oc
    .route({
      method: 'POST',
      path: '/TranslateString',
      tags: ['Text'],
      summary: 'Text - Translate string',
      description: 'Translate a string into a different language',
    })
    .input(InputTranslateStringSchema)
    .output(OutputStringSchema),
  postTrimString: oc
    .route({
      method: 'POST',
      path: '/TrimString',
      tags: ['Text'],
      summary: 'Text - Trim string',
      description: 'Trim leading or trailing whitespace from a string',
    })
    .input(InputTrimStringSchema)
    .output(OutputStringSchema),
  postURLDecode: oc
    .route({
      method: 'POST',
      path: '/URLDecode',
      tags: ['Text'],
      summary: 'Text - Decode URL',
      description: 'Decode an encoded URL',
    })
    .input(
      v.pipe(
        v.object({
          source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
        }),
        v.metadata({ examples: [{ source: 'The%20brown%20cow' }] }),
      ),
    )
    .output(OutputStringSchema),
  postURLEncode: oc
    .route({
      method: 'POST',
      path: '/URLEncode',
      tags: ['Text'],
      summary: 'Text - Encode URL',
      description: 'Generate an encoded string from a complex hyperlink',
    })
    .input(InputStringSchema)
    .output(OutputStringSchema),
  postValidateEmail: oc
    .route({
      method: 'POST',
      path: '/ValidateEmail',
      tags: ['Text'],
      summary: 'Text - Validate email',
      description: 'Determine if an email address is valid',
    })
    .input(
      v.pipe(
        v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
        v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
      ),
    )
    .output(OutputStringSchema),
  postVerifyHash: oc
    .route({
      method: 'POST',
      path: '/VerifyHash',
      tags: ['Text'],
      summary: 'Text - Verify hash',
      description: 'Verify a hashed value against the original source string',
    })
    .input(InputVerifyHashSchema)
    .output(OutputBooleanSchema),
  postWatermarkImage: oc.route({
    method: 'POST',
    path: '/WatermarkImage',
    tags: ['Files'],
    summary: 'Files - Watermark Image',
    description: 'Add watermark text to an image',
  }),
  postWorldTime: oc
    .route({
      method: 'POST',
      path: '/WorldTime',
      tags: ['DateTime'],
      summary: 'DateTime - Get world time',
      description: 'Convert date and time from one time zone to another',
    })
    .input(InputDateTimeConversionSchema)
    .output(OutputStringSchema),
  postXMLtoJSON: oc
    .route({
      method: 'POST',
      path: '/XMLtoJSON',
      tags: ['Data'],
      summary: 'Data - XML to JSON',
      description: 'Convert an XML string to a JSON object',
    })
    .input(InputXmlConversionJSONSchema)
    .output(OutputStringSchema),
}
