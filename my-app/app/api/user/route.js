import prisma from "@/lib/prisma";

export async function POST(request) {
    
      const body = typeof request.json === 'function' ? await request.json() : request;
  
      console.log(body); 
  
      const user = await prisma.userTable.create({
        data: {
          name: body.name,
          email: body.email,
          class: body.class
        },
      });
      return Response.json(user, { status: 201, message: "User created successfully"});
    
  }

  export async function GET(request) {
    
      const users = await prisma.userTable.findMany();
      return Response.json(users, { status: 200, message: "User fetched successfully"});
    
  }

  export async function SEARCH(request){
    const { searchParams } = new URL(request.url);
    const nameQuery = searchParams.get("name");
    const users = await prisma.userTable.findMany({
      where: {
        name: nameQuery
      }
    })
    return Response.json(users, { status: 200, message: "User fetched successfully"});
  }

