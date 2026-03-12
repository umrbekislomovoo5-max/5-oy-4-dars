import { fileURLToPath } from "node:url"
import * as path from "node:path"
import express from "express"
import ejs from "ejs"

const PORT = parseInt( process.env.PORT || 3_000 )
const __filename = fileURLToPath( import.meta.url )
const __dirname = path.dirname( __filename )


const app = express()

app.use( express.static( path.join( __dirname, "..", "public" ) ) )

app.engine( "html", ejs.renderFile )
app.set( "view engine", "html" )
app.set( "view options", { _with: true } )

app.set( "views", path.join( __dirname, "views" ) )

app.get( "/", ( _, res ) => res.render( "index"))
app.get( "/elements", ( _, res ) => res.render( "elements", {
	images: [
		{ imgsURL: "/images/pic01.jpg" },
		{ imgsURL: "/images/pic02.jpg" },
		{ imgsURL: "/images/pic03.jpg" },
		{ imgsURL: "/images/pic04.jpg" },
		{ imgsURL: "/images/pic05.jpg" },
		{ imgsURL: "/images/pic06.jpg" },
		{ imgsURL: "/images/pic07.jpg" },
		{ imgsURL: "/images/pic08.jpg" }
	]
} ) )
app.get("/left-sidebar",(_,res)=>res.render("left-sidebar"));
app.get("/no-sidebar",(_,res)=>res.render("no-sidebar"));
app.get("/right-sidebar",(_,res)=>res.render("right-sidebar"))


app.listen( PORT, () => {

	console.info( `Server ready at: ${ PORT }` )
} )
