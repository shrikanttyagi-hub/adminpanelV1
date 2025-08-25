import { apiConnector } from "../apiConnector";
import { userDataEndpoints } from "../apis"

export function getUsers(){
    return apiConnector("GET", userDataEndpoints.GET_USER_DATA_API)
        .then(res => {
            // console.log(result?.data?.results);
            const formattedData = res.data.results.map((user, index) => ({
                id: index + 1,
                name: `${user.name.first} ${user.name.last}`,
                email: user.email,
                phone: user.phone,
                country: user.location.country,
              }));

            return formattedData || [];
        })
        .catch(error => {
            console.log(error);
            return [];
        });
}