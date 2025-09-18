const user = {
    name: "Matshidiso Mbele",
    imageUrl: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRBwUYGPFAsbmcb0t6HXI8WUfGFqM845cKY9wdPsBBTAY7FfKAVPvVnaraNVDjScWkn2vwbEcj9xkFs-M9vvZsy7nYY9RDw-eDuqOTDv1iSNJSM5zqmTerf&usqp=CAc",
    imageSize: 340,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
        
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            borderRadius: '100px',
            width: user.imageSize,
            height: user.imageSize,
            
          }}
        />
      </>
    );
  }