import {Client} from 'pg';
import config from '../config/config.json' with {type: "json"};
import {top10_horror_movies} from '../queries/queries.ts';
import {moviesList} from '../queries/queries.ts';

export class DBCommons {

    //Common method to get the data based on query
    async getData(query:string){

        //Create a configuration to connect with the database. 
        const dbUrl = new Client({
            host: config.db.host,
            port :config.db.port,
            database: config.db.database,
            user: config.db.user,
            password: config.db.password
        })

        //Connect to the database
        await dbUrl.connect();

        //Execute the query and store the data in one of the variables. 
        const data = await dbUrl.query(query);

        //Close the database connection. 
        await dbUrl.end();

        //Return the records from the database in the form of an array of objects. 
        return data.rows;

    }

}

let obj = new DBCommons();
let data = await obj.getData(top10_horror_movies);
console.log(data);
console.log(data[1]["movie_actor"]);