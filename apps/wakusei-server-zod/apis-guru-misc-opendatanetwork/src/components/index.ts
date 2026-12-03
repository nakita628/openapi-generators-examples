import * as z from 'zod'

export const DataAvailabilitySchema = z.any()

export type DataAvailabilitySchema = z.infer<typeof DataAvailabilitySchema>

export const DataConstraintsSchema = z.any()

export type DataConstraintsSchema = z.infer<typeof DataConstraintsSchema>

export const DataValuesSchema = z.any()

export type DataValuesSchema = z.infer<typeof DataValuesSchema>

export const EntityLookupSchema = z.any()

export type EntityLookupSchema = z.infer<typeof EntityLookupSchema>

export const EntityRelationshipsSchema = z.any()

export type EntityRelationshipsSchema = z.infer<typeof EntityRelationshipsSchema>

export const MapCreationSchema = z.any()

export type MapCreationSchema = z.infer<typeof MapCreationSchema>

export const SearchDatasetsSchema = z.any()

export type SearchDatasetsSchema = z.infer<typeof SearchDatasetsSchema>

export const SearchQuestionsSchema = z.any()

export type SearchQuestionsSchema = z.infer<typeof SearchQuestionsSchema>

export const SuggestionsSchema = z.any()

export type SuggestionsSchema = z.infer<typeof SuggestionsSchema>
