
/**
 * Converts from days like 1d,2d,3d etc to milliseconds
 * @param {import("jsonwebtoken").SignOptions["expiresIn"]} dayStr 
 * @returns time in milliseconds
 */
const fromJwtDaysToMilliseconds = ( dayStr = "7d" ) =>
{
    const days = typeof dayStr === "string" && dayStr.endsWith( "d" ) ? +dayStr.replace( "d", "" ) : 7;
    const milliseconds = days * 24 * 60 * 60 * 1000;
    return milliseconds;
};


module.exports = {
    fromJwtDaysToMilliseconds
}