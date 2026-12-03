import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CinemaDetailSearchCinemaName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cinema_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSearchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyCreditsSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyCreditsSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchCompanyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographyTypeSearchFilmographyDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filmography_description: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreTypeSearchGenreDescription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ genre_description: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchallMovieGenreType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_genre_type: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobSearchJobTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobSearchallCompanyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchallUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieCastSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieCastSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NewsSearchTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PeopleSearchUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ShowtimeSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchlistSearchMovieTitle: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchlistSearchallParam: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
