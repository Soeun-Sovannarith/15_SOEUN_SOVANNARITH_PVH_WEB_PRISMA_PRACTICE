import prisma from "@/lib/prisma";

export async function PUT(request, { params }) {
   const { id } = await params; 
    const body = await request.json();

    
        const user = await prisma.userTable.update({
            where: {
                id: Number(id) 
            },
            data: {
                name: body.name,
                email: body.email,
                class: body.class
            }
        });
        return Response.json({ message: "Student updated successfully", user }, { status: 200 });
}

export async function DELETE(_, { params }) {
    const { id } = await params; 
    const user = await prisma.userTable.delete({
        where: {
            id: Number(id)
        }
    })
    return Response.json({message: "Student deleted successfully", user }, { status: 200 });
}

export async function GET(_, { params }) {
    const { id } = await params; 
    const user = await prisma.userTable.findUnique({
        where: {
            id: Number(id)
        }
    })
    return Response.json({message: "Student fetched successfully", user }, { status: 200 });
}