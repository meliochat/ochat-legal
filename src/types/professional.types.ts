export interface ProfessionalRegistration {
    id: string
    jurisdiction: string
    number: string
    confirmed: boolean
}

export interface Professional {
    name: string
    profession: string
    university: string
    universityAbbreviation: string
    graduationYear: number
    experienceStartYear: number
    practiceArea: string
    registrations: ProfessionalRegistration[]
}
